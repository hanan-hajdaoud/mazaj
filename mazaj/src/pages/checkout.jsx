import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function Checkout({ onPlaceOrder }) {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart();

  const [fallbackItems, setFallbackItems] = useState([
    {
      id: 1,
      category: "Mugs & Drinkware",
      name: "Speckled Terracotta Morning Mug",
      subtitle: "12 oz . Raw Clay Base & Satin Glaze",
      price: 38,
      quantity: 1,
      image: "/img/mugs.png",
    },
    {
      id: 2,
      category: "Plates & Tableware",
      name: "Raw Rim Stoneware Pasta Bowl",
      subtitle: "8.5 in . Oat Matte Interior",
      price: 46,
      quantity: 1,
      image: "/img/Plates.png",
    },
    {
      id: 3,
      category: "Scented Candles",
      name: "Cedarwood & Wild Sage Candle",
      subtitle: "9 oz . 55-Hour Clean Soy Burn",
      price: 34,
      quantity: 1,
      image: "/img/candle1.png",
    },
  ]);

  const usingSharedCart = items.length > 0;
  const displayItems = usingSharedCart ? items : fallbackItems;
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftNote, setGiftNote] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [zipMsg, setZipMsg] = useState("");
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  function updateQty(item, change) {
    const currentQty = Number(item.quantity) || 1;
    const newQty = currentQty + change > 1 ? currentQty + change : 1;

    if (usingSharedCart) {
      updateQuantity(item.id, newQty);
    } else {
      setFallbackItems(
        fallbackItems.map(function (el) {
          if (el.id === item.id) {
            return { ...el, quantity: newQty };
          }
          return el;
        }),
      );
    }
  }

  function removeItem(id) {
    if (usingSharedCart) {
      removeFromCart(id);
    } else {
      setFallbackItems(
        fallbackItems.filter(function (el) {
          return el.id !== id;
        }),
      );
    }
  }

  function handleEstimate() {
    if (zipCode.trim().length < 4) {
      setZipMsg("Please enter a valid ZIP or postal code.");
    } else {
      setZipMsg("Shipping available to " + zipCode + ".");
    }
  }

  function handleApplyPromo() {
    if (promoInput.trim().toUpperCase() === "HEARTH10") {
      setDiscountRate(0.1);
      setPromoMsg("Promo applied: 10% off!");
    } else {
      setDiscountRate(0);
      setPromoMsg("Invalid code. Try HEARTH10 for 10% off.");
    }
  }

  let currentSubtotal = 0;
  if (usingSharedCart) {
    currentSubtotal = subtotal;
  } else {
    for (let i = 0; i < fallbackItems.length; i++) {
      currentSubtotal += fallbackItems[i].price * fallbackItems[i].quantity;
    }
  }

  const discountAmount = currentSubtotal * discountRate;
  const afterDiscount = currentSubtotal - discountAmount;
  const giftCost = giftWrap ? 6 : 0;
  const shippingCost = shippingMethod === "express" ? 14 : 0;
  const tax = afterDiscount * 0.08;
  const total = afterDiscount + giftCost + shippingCost + tax;

  function handleSubmit(e) {
    e.preventDefault();
    setOrderConfirmed(true);
    if (onPlaceOrder) {
      onPlaceOrder(displayItems, total.toFixed(2));
    }
    if (usingSharedCart) {
      clearCart();
    }
  }

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      <div className="mx-auto max-w-7xl min-w-0">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
          <p className="text-xs sm:text-base text-[#2C1E16]">
            01/BAG ● <span className="text-[#A23E18]">02/CHECKOUT</span>
          </p>
          <Link
            to="/account"
            className="text-xs sm:text-sm text-[#390C00] hover:text-[#A23E18] shrink-0"
          >
            Account →
          </Link>
        </div>

        <div className="flex flex-col md:flex-row text-[#390C00] justify-between items-start md:items-end gap-2 min-w-0">
          <h1 className="text-2xl sm:text-3xl md:text-[36px] font-bold font-serif">
            Your Studio Bag
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-[#6E5D55]">
            Small-batch ceramics packed in 100% plastic-free honeycomb kraft.
          </p>
        </div>
        <br />

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-[30px] items-stretch lg:items-start">
          <div className="flex flex-col gap-4 sm:gap-[20px] w-full lg:w-[60%] min-w-0">
            {displayItems.map(function (item) {
              const qty = Number(item.quantity) || 1;
              const price = Number(item.price) || 0;

              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row gap-4 sm:gap-[20px] p-4 sm:p-[20px] bg-white rounded-xl min-w-0"
                >
                  <img
                    src={item.imgSrc || item.image || item.img}
                    alt={item.name}
                    className="rounded-xl w-full sm:w-24 h-48 sm:h-24 object-cover shrink-0"
                  />
                  <div className="flex flex-col w-full min-w-0">
                    <div className="flex justify-between items-start sm:items-end gap-2">
                      <p className="text-xs sm:text-sm text-[#A23E18]">
                        {item.category || "Handcrafted Ceramic"}
                      </p>
                      <button
                        type="button"
                        onClick={function () {
                          removeItem(item.id);
                        }}
                        className="cursor-pointer hover:text-[#A23E18] shrink-0 px-1"
                      >
                        ×
                      </button>
                    </div>
                    <p className="font-bold text-lg sm:text-[20px] break-words">
                      {item.name}
                    </p>
                    <p className="text-xs sm:text-[14px] text-[#6E5D55] break-words">
                      {item.subtitle ||
                        (item.size
                          ? `${item.size} • ${item.glaze}`
                          : "Small-batch Studio Piece")}
                    </p>
                    <div className="flex flex-wrap justify-between items-center gap-2 mt-2">
                      <div className="flex items-center gap-[10px] border rounded-xl px-[12px] py-[2px] mt-[5px] shrink-0">
                        <button
                          type="button"
                          onClick={function () {
                            updateQty(item, -1);
                          }}
                          className="cursor-pointer"
                        >
                          -
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          onClick={function () {
                            updateQty(item, 1);
                          }}
                          className="cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <p className="font-bold text-sm sm:text-base">
                        {(price * qty).toFixed(2)} ₪
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="border rounded-xl bg-[#F6E6DF] p-4 sm:p-[20px] min-w-0">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex gap-3 sm:gap-[15px] items-start min-w-0">
                  <span className="rounded-full bg-[#DCE8C5] w-10 h-10 flex items-center justify-center shrink-0">
                    🎁
                  </span>
                  <div className="flex flex-col min-w-0">
                    <p className="font-bold text-sm sm:text-base">
                      Artisanal Gift Wrapping{" "}
                      <span className="rounded-xl bg-[#DCE8C5] px-[5px] py-[.5px] text-xs">
                        +6.00 ₪
                      </span>
                    </p>
                    <p className="text-xs sm:text-sm text-[#4A3B35]">
                      Hand-wrapped in textured kraft paper, linen twine, and a
                      sprig of dried eucalyptus.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={function () {
                    setGiftWrap(!giftWrap);
                  }}
                  className={
                    giftWrap
                      ? "rounded-full w-11 h-6 bg-[#A23E18] p-[4px] flex items-center justify-end cursor-pointer shrink-0"
                      : "rounded-full w-11 h-6 bg-[#EAD5CC] p-[4px] flex items-center justify-start cursor-pointer shrink-0"
                  }
                >
                  <span className="rounded-full bg-white w-4 h-4"></span>
                </button>
              </div>

              <br />
              <div className="flex justify-between items-center gap-2">
                <label className="font-bold text-sm sm:text-base">
                  Custom Gift Note
                </label>
                <p className="text-xs sm:text-sm shrink-0">
                  {giftNote.length} / 180
                </p>
              </div>
              <textarea
                rows="3"
                maxLength={180}
                value={giftNote}
                onChange={function (e) {
                  setGiftNote(e.target.value);
                }}
                placeholder="Write a warm, personal message to be handwritten on our cotton-rag studio card..."
                className="w-full rounded-xl p-[12px] mt-[6px] bg-white text-xs sm:text-sm"
              ></textarea>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:gap-[20px] w-full lg:w-[40%] min-w-0">
            <div className="flex flex-col rounded-xl bg-[#FAF0EC] p-4 sm:p-[20px] gap-4 sm:gap-[20px] min-w-0">
              <div className="flex justify-between items-center gap-2">
                <p className="font-serif font-bold text-xl sm:text-[28px] text-[#390C00]">
                  Shipping Estimator
                </p>
                <span className="text-lg sm:text-[20px] shrink-0">🚚</span>
              </div>
              <div className="flex flex-col sm:flex-row justify-between gap-2 sm:gap-[12px]">
                <input
                  type="text"
                  value={zipCode}
                  onChange={function (e) {
                    setZipCode(e.target.value);
                  }}
                  placeholder="Enter ZIP / Postal Code"
                  className="rounded-xl p-[10px] w-full bg-white text-sm min-w-0"
                />
                <button
                  type="button"
                  onClick={handleEstimate}
                  className="bg-[#EAD5CC] rounded-xl py-[10px] px-[20px] text-[#2C1E16] font-medium cursor-pointer shrink-0 w-full sm:w-auto"
                >
                  Estimate
                </button>
              </div>

              {zipMsg !== "" && (
                <p className="text-[#7A6A63] text-[13px] -mt-[6px] break-words">
                  {zipMsg}
                </p>
              )}

              <div
                onClick={function () {
                  setShippingMethod("standard");
                }}
                className="flex justify-between items-center gap-2 rounded-xl bg-white p-4 sm:p-[20px] cursor-pointer min-w-0"
              >
                <div className="flex gap-[8px] items-center min-w-0">
                  <input
                    type="radio"
                    name="choice"
                    className="accent-[#A23E18] shrink-0"
                    checked={shippingMethod === "standard"}
                    readOnly
                  />
                  <div className="flex flex-col text-[#390C00] min-w-0">
                    <span className="font-bold text-sm sm:text-base">
                      Standard Ground
                    </span>
                    <p className="text-xs sm:text-sm">4-6 business days</p>
                  </div>
                </div>
                <p className="text-[#7A6A63] text-sm sm:text-base shrink-0">
                  Free
                </p>
              </div>

              <div
                onClick={function () {
                  setShippingMethod("express");
                }}
                className="flex justify-between items-center gap-2 rounded-xl bg-white p-4 sm:p-[20px] cursor-pointer min-w-0"
              >
                <div className="flex gap-[8px] items-center min-w-0">
                  <input
                    type="radio"
                    name="choice"
                    className="accent-[#A23E18] shrink-0"
                    checked={shippingMethod === "express"}
                    readOnly
                  />
                  <div className="flex flex-col text-[#390C00] min-w-0">
                    <span className="font-bold text-sm sm:text-base">
                      Express Studio Air
                    </span>
                    <p className="text-xs sm:text-sm">2 business days</p>
                  </div>
                </div>
                <p className="text-sm sm:text-base shrink-0">14.00 ₪</p>
              </div>
            </div>

            <div className="flex flex-col rounded-xl bg-[#F6E6DF] p-4 sm:p-[20px] gap-[10px] min-w-0">
              <p className="font-serif font-bold text-xl sm:text-[28px] text-[#390C00]">
                Order Summary
              </p>
              <div className="flex flex-col sm:flex-row justify-between gap-2 sm:gap-[12px]">
                <input
                  type="text"
                  value={promoInput}
                  onChange={function (e) {
                    setPromoInput(e.target.value);
                  }}
                  placeholder="PROMO CODE (TRY HEARTH10)"
                  className="w-full rounded-lg p-[10px] bg-white text-sm min-w-0"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="bg-[#EAD5CC] rounded-lg py-[10px] px-[20px] font-medium text-[#2C1E16] cursor-pointer shrink-0 w-full sm:w-auto"
                >
                  Apply
                </button>
              </div>

              {promoMsg !== "" && (
                <p
                  className={
                    (discountRate > 0 ? "text-[#2D5A3C]" : "text-[#A23E18]") +
                    " text-[13px] break-words"
                  }
                >
                  {promoMsg}
                </p>
              )}

              <div className="flex justify-between gap-2 text-sm sm:text-base text-[#4A3B35] mt-[10px]">
                <p>Subtotal</p>
                <p className="shrink-0">{currentSubtotal.toFixed(2)} ₪</p>
              </div>

              {discountRate > 0 && (
                <div className="flex justify-between gap-2 text-sm sm:text-base text-[#2D5A3C]">
                  <p>Discount (10%)</p>
                  <p className="shrink-0">-{discountAmount.toFixed(2)} ₪</p>
                </div>
              )}

              {giftWrap && (
                <div className="flex justify-between gap-2 text-sm sm:text-base text-[#4A3B35]">
                  <p>Kraft & Botanical Gift Wrap</p>
                  <p className="shrink-0">6.00 ₪</p>
                </div>
              )}

              <div className="flex justify-between gap-2 text-sm sm:text-base text-[#4A3B35]">
                <p>Shipping</p>
                <p className="shrink-0">
                  {shippingCost === 0 ? "Free" : "14.00 ₪"}
                </p>
              </div>
              <div className="flex justify-between gap-2 text-sm sm:text-base text-[#4A3B35]">
                <p>Estimated Tax</p>
                <p className="shrink-0">{tax.toFixed(2)} ₪</p>
              </div>
              <div className="flex justify-between items-center gap-2 bg-[#FAF0EC] font-bold p-4 sm:p-[20px] rounded-b-xl -mx-4 sm:-mx-[20px] -mb-4 sm:-mb-[20px]">
                <p className="text-[#2C1E16] text-base sm:text-lg">Total</p>
                <p className="text-[#A23E18] font-serif text-xl sm:text-[25px] shrink-0">
                  {total.toFixed(2)} ₪
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col bg-white rounded-xl p-4 sm:p-[20px] gap-4 sm:gap-[20px] min-w-0"
            >
              <div className="flex flex-wrap justify-between items-center gap-2">
                <p className="font-serif font-bold text-xl sm:text-[28px] text-[#390C00]">
                  Secure Payment
                </p>
                <p className="text-[#7A6A63] text-xs sm:text-[14px] shrink-0">
                  🔒 256-bit SSL
                </p>
              </div>

              <div className="flex bg-[#FAF0EC] rounded-xl p-[6px]">
                <button
                  type="button"
                  onClick={function () {
                    setPaymentMethod("card");
                    setOrderConfirmed(false);
                  }}
                  className={
                    paymentMethod === "card"
                      ? "w-[50%] bg-white rounded-lg font-medium text-[#390C00] py-[8px] text-xs sm:text-sm cursor-pointer"
                      : "w-[50%] rounded-xl font-medium text-[#7A6A63] py-[8px] text-xs sm:text-sm cursor-pointer"
                  }
                >
                  💳 Card
                </button>
                <button
                  type="button"
                  onClick={function () {
                    setPaymentMethod("apple");
                    setOrderConfirmed(false);
                  }}
                  className={
                    paymentMethod === "apple"
                      ? "w-[50%] bg-white rounded-lg font-medium text-[#390C00] py-[8px] text-xs sm:text-sm cursor-pointer"
                      : "w-[50%] rounded-xl font-medium text-[#7A6A63] py-[8px] text-xs sm:text-sm cursor-pointer"
                  }
                >
                  📱 Apple Pay
                </button>
              </div>

              {paymentMethod === "card" ? (
                <>
                  <div className="min-w-0">
                    <label className="text-xs sm:text-[14px] font-medium text-[#2C1E16]">
                      Card Number
                    </label>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={function (e) {
                        setCardNumber(e.target.value);
                      }}
                      placeholder="4242•••• ••••4242"
                      className="w-full bg-[#FAF0EC] rounded-xl p-[10px] mt-1 text-sm min-w-0"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-[10px] justify-between min-w-0">
                    <div className="w-full sm:w-[50%] min-w-0">
                      <label className="text-xs sm:text-[14px] font-medium text-[#2C1E16]">
                        Expiry
                      </label>
                      <input
                        type="text"
                        required
                        value={expiry}
                        onChange={function (e) {
                          setExpiry(e.target.value);
                        }}
                        placeholder="MM / YY"
                        className="rounded-xl bg-[#FAF0EC] p-[10px] mt-1 w-full text-sm min-w-0"
                      />
                    </div>
                    <div className="w-full sm:w-[50%] min-w-0">
                      <label className="text-xs sm:text-[14px] font-medium text-[#2C1E16]">
                        CVC
                      </label>
                      <input
                        type="text"
                        required
                        value={cvc}
                        onChange={function (e) {
                          setCvc(e.target.value);
                        }}
                        placeholder="123"
                        className="rounded-xl bg-[#FAF0EC] p-[10px] mt-1 w-full text-sm min-w-0"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center text-center bg-[#FAF0EC] rounded-xl p-4 sm:p-[20px] gap-[8px]">
                  <span className="text-[22px]">🛡️</span>
                  <p className="text-[#7A6A63] text-xs sm:text-[14px]">
                    Express checkout with Apple Pay will open Touch ID / Face ID
                    confirmation.
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="text-white bg-[#A23E18] rounded-xl px-[10px] py-[15px] font-bold text-sm sm:text-base cursor-pointer"
              >
                Complete Order →
              </button>

              {orderConfirmed && (
                <div className="flex items-start gap-[12px] bg-[#DCE8C5] rounded-xl p-3 sm:p-[15px]">
                  <span className="text-[#2D5A3C] font-bold text-[18px] shrink-0">
                    ✔
                  </span>
                  <div className="min-w-0">
                    <p className="text-[#2C1E16] font-bold text-xs sm:text-[14px]">
                      Order Confirmed!
                    </p>
                    <p className="text-[#2D5A3C] text-xs sm:text-[13px] break-words">
                      Thank you for supporting mazaj. Your confirmation #HC-4092
                      is on its way.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
