import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function Wishlist({ items, removeItem }) {
  const { addToCart } = useCart();

  const [localItems, setLocalItems] = useState([
    {
      id: 101,
      category: "Mugs & Drinkware",
      name: "Moss Glaze Matcha Bowl",
      subtitle: "Hand-thrown Stoneware",
      price: 48,
      image: "/image/Matcha .png",
    },
    {
      id: 102,
      category: "Plates & Tableware",
      name: "Fluted Terracotta Pitcher",
      subtitle: "Artisanal Clay Finish",
      price: 84,
      image: "/image/Terracotta .png",
    },
    {
      id: 103,
      category: "Mugs & Drinkware",
      name: "Pinched Espresso Duo",
      subtitle: "Set of 2 • Raw Clay",
      price: 42,
      image: "/image/Espresso .png",
    },
    {
      id: 104,
      category: "Scented Candles",
      name: "Wild Sage Lidded Candle",
      subtitle: "9 oz • Clean Soy Burn",
      price: 38,
      image: "/image/Candle3.png",
    },
  ]);

  const [message, setMessage] = useState("");

  const activeItems = items || localItems;

  function handleRemove(id) {
    if (removeItem) {
      removeItem(id);
    } else {
      let updatedItems = [];
      for (let i = 0; i < localItems.length; i++) {
        if (localItems[i].id !== id) {
          updatedItems.push(localItems[i]);
        }
      }
      setLocalItems(updatedItems);
    }
  }

  function handleAddToBag(product) {
    const cleanPrice =
      Number(String(product.price).replace(/[₪$]/g, "").trim()) || 0;

    addToCart(
      {
        ...product,
        price: cleanPrice,
        glaze: "Standard",
        size: "Standard",
      },
      1,
    );

    setMessage("Added " + product.name + " to Bag!");

    setTimeout(function () {
      setMessage("");
    }, 3000);
  }

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      {message !== "" && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 bg-[#2C1E16] text-white text-xs sm:text-sm px-4 sm:px-6 py-3 rounded-xl shadow-md text-center sm:text-left">
          {message}
        </div>
      )}

      <div className="mb-3">
        <Link
          to="/account"
          className="text-xs sm:text-sm text-[#2C1E16] hover:text-[#A23E18]"
        >
          ← Account
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1.5 mb-6 sm:mb-[25px]">
        <p className="font-serif font-bold text-[#2C1E16] text-2xl sm:text-3xl md:text-[36px]">
          Saved Wishlist
        </p>
        <p className="text-[#6E5D55] text-xs sm:text-[14px]">
          Curated for your table
        </p>
      </div>

      {activeItems.length === 0 ? (
        <p className="text-center text-[#6E5D55] text-base sm:text-[20px] py-12 sm:py-16">
          Your wishlist is currently empty.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-[30px]">
          {activeItems.map(function (item) {
            const displayPrice =
              typeof item.price === "number"
                ? `${item.price.toFixed(2)} ₪`
                : String(item.price).replace(/\$/g, "") + " ₪";

            return (
              <div
                key={item.id}
                className="flex flex-col bg-white rounded-xl p-4 sm:p-[20px] gap-4 sm:gap-[20px] min-w-0"
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="rounded-xl object-cover w-full h-64 sm:h-80 md:h-[400px]"
                  />
                  <button
                    type="button"
                    onClick={function () {
                      handleRemove(item.id);
                    }}
                    className="absolute top-3 right-3 bg-white rounded-full w-11 h-11 sm:w-14 sm:h-14 flex justify-center items-center text-xl sm:text-[26px] cursor-pointer hover:bg-[#FCEEE8] shadow-xs"
                  >
                    ♡
                  </button>
                </div>

                <div className="flex flex-col gap-[6px] min-w-0">
                  <p className="text-[#2C1E16] font-bold text-xl sm:text-2xl md:text-[30px] leading-snug">
                    {item.name}
                  </p>
                  <div className="flex flex-wrap justify-between items-center gap-2 mt-1">
                    <p className="text-[#6E5D55] text-base sm:text-[20px]">
                      {displayPrice}
                    </p>
                    <button
                      type="button"
                      onClick={function () {
                        handleAddToBag(item);
                      }}
                      className="text-[#A23E18] font-medium text-sm sm:text-[16px] hover:underline cursor-pointer shrink-0"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}