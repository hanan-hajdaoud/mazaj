import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { fetchProductById } from "../api/mockApi";
import { useCart } from "../hooks/useCart";

function getSpecsByProduct(product) {
  const sub = product && product.subCategory ? product.subCategory : "";

  if (sub === "Pasta & Soup Bowls") {
    return {
      dimensions: 'Diameter: 8.75" • Depth: 2.4" • Capacity: 28 oz',
      care: "Dishwasher & microwave safe. Avoid sudden thermal shock from freezer to oven.",
    };
  }

  if (sub === "Serving Platters") {
    return {
      dimensions: '14" Wide • Hand-Built Rim • Low Profile',
      care: "Dishwasher & microwave safe. Avoid sudden thermal shock from freezer to oven.",
    };
  }

  return {
    dimensions: 'Dinner Plates: 10.5" • Salad Plates: 8.2" • Bowls: 6.5"',
    care: "Dishwasher & microwave safe. Avoid sudden thermal shock from freezer to oven.",
  };
}

export default function SiennaHearthSet({
  productId = "sienna-hearth-12-piece-set",
}) {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const stateProduct = location.state?.product || null;
  const activeId = id || stateProduct?.id || productId;

  const [product, setProduct] = useState(stateProduct);
  const [qty, setQty] = useState(1);
  const [statusMsg, setStatusMsg] = useState("");
  const { addToCart, totalCount } = useCart();

  useEffect(
    function () {
      window.scrollTo(0, 0);
      setQty(1);
      setStatusMsg("");

      if (stateProduct && String(stateProduct.id) === String(activeId)) {
        setProduct(stateProduct);
        return;
      }

      fetchProductById(activeId)
        .then(function (data) {
          setProduct(data || stateProduct || null);
        })
        .catch(function () {
          setProduct(stateProduct || null);
        });
    },
    [activeId, stateProduct]
  );

  const unitPrice = product && product.price ? product.price : 250;
  const productName =
    product && product.name ? product.name : "Sienna Hearth 12-Piece Set";
  const productDescription =
    product && product.description
      ? product.description
      : "Four dinner plates, four salad plates, and four deep cereal bowls finished in our signature iron-speckled terracotta glaze.";
  const productImage =
    product && product.imgSrc ? product.imgSrc : "img/sienna-hearth-set.jpg";
  const productAlt = product && product.alt ? product.alt : productName;
  const productBadge =
    product && product.badge
      ? product.subCategory
        ? product.subCategory.toUpperCase() + " (" + product.badge + ")"
        : product.badge
      : "12-PIECE DINNERWARE SET";

  const specs = getSpecsByProduct(product);

  function decreaseQty() {
    if (qty > 1) {
      setQty(qty - 1);
      setStatusMsg("");
    }
  }

  function increaseQty() {
    setQty(qty + 1);
    setStatusMsg("");
  }

  function changeQty(event) {
    const newValue = Number(event.target.value);
    if (newValue >= 1) {
      setQty(newValue);
    } else {
      setQty(1);
    }
    setStatusMsg("");
  }

  function handleAddToCart(event) {
    event.preventDefault();
    const safeQty = Number(qty) >= 1 ? Number(qty) : 1;

    const itemToAdd = product
      ? { ...product, price: unitPrice }
      : {
          id: activeId,
          name: productName,
          category: "plates",
          subCategory: "Dinnerware Sets",
          badge: productBadge,
          price: unitPrice,
          description: productDescription,
          imgSrc: productImage,
          alt: productAlt,
        };

    addToCart(itemToAdd, safeQty);

    const totalPrice = unitPrice * safeQty;
    setStatusMsg(
      "Added " + safeQty + " item(s) to your cart - Total: " + totalPrice + " ₪"
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-4 overflow-x-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate("/plates")}
          className="flex items-center gap-2 px-2 sm:px-4 py-2 text-[#2C241E] text-xs sm:text-sm font-medium cursor-pointer hover:text-[#9c5a3c]"
          title="Back to Plates"
        >
          <span aria-hidden="true">←</span>
          <span>Plates</span>
        </button>

        <button
          type="button"
          onClick={() => navigate("/styling-inspiration")}
          className="flex items-center gap-2 px-2 sm:px-4 py-2 text-[#2C241E] text-xs sm:text-sm font-medium cursor-pointer hover:text-[#9c5a3c]"
          title="Next to Styling Inspiration"
        >
          <span>Styling Inspiration</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <main className="bg-[#FBF6F0] border border-[#E5D7C6] rounded-2xl md:rounded-3xl overflow-hidden flex flex-col md:flex-row">
        <section className="relative w-full md:w-1/2 min-h-[260px] sm:min-h-[340px] md:min-h-[440px] lg:min-h-[520px] group overflow-hidden min-w-0">
          <img
            src={productImage}
            alt={productAlt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <p className="absolute bottom-3 left-3 md:bottom-4 md:left-4 bg-white/95 text-[#2C241E] text-[11px] md:text-xs font-medium px-3.5 py-2 rounded-full max-w-[calc(100%-1.5rem)] truncate">
            {productName}
          </p>
        </section>

        <section className="w-full md:w-1/2 p-4 sm:p-5 md:p-7 lg:p-10 flex flex-col justify-between gap-6 text-[#2C241E] min-w-0">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs tracking-wider text-[#7A6A58]">
              <p className="min-w-0">{productBadge}</p>
              <p className="font-medium shrink-0">● In Stock • Ready to Ship</p>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2 md:gap-4">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold min-w-0">
                {productName}
              </h1>
              <p className="text-lg md:text-xl font-semibold text-[#C85A32] shrink-0">
                {unitPrice * qty} ₪
              </p>
            </div>

            <p className="text-sm lg:text-base leading-relaxed text-[#5C4F42]">
              {productDescription}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 lg:gap-4 pt-2">
              <section className="bg-white/70 border border-[#E5D7C6] rounded-2xl p-3.5 lg:p-4 min-w-0">
                <h3 className="text-xs font-semibold tracking-wider text-[#7A6A58] mb-1">
                  Dimensions
                </h3>
                <p className="text-xs lg:text-sm text-[#3E332A]">
                  {specs.dimensions}
                </p>
              </section>

              <section className="bg-white/70 border border-[#E5D7C6] rounded-2xl p-3.5 lg:p-4 min-w-0">
                <h3 className="text-xs font-semibold tracking-wider text-[#7A6A58] mb-1">
                  Care Instructions
                </h3>
                <p className="text-xs lg:text-sm text-[#3E332A]">{specs.care}</p>
              </section>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <form
              onSubmit={handleAddToCart}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:gap-4"
            >
              <label htmlFor="quantity" className="sr-only">
                Quantity
              </label>

              <div className="flex items-center justify-between sm:justify-center border border-[#E8D5B0] rounded-xl bg-white overflow-hidden shrink-0">
                <button
                  type="button"
                  onClick={decreaseQty}
                  className="px-4 sm:px-3 py-2.5 lg:p-3 text-[#2C241E] hover:bg-[#F3ECE2] transition cursor-pointer"
                >
                  -
                </button>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  value={qty}
                  onChange={changeQty}
                  min="1"
                  className="w-12 text-center text-sm font-medium focus:outline-none"
                />
                <button
                  type="button"
                  onClick={increaseQty}
                  className="px-4 sm:px-3 py-2.5 lg:p-3 text-[#2C241E] hover:bg-[#F3ECE2] transition cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="submit"
                className="flex-1 bg-[#C85A3C] hover:bg-[#9E3F1E] transition text-white text-sm lg:text-base font-medium py-3 px-4 lg:p-4 rounded-xl cursor-pointer"
              >
                Add to Set
              </button>
            </form>

            {statusMsg && (
              <p className="text-xs lg:text-sm font-medium text-[#9E3F1E] bg-white/80 border border-[#E5D7C6] rounded-xl px-4 py-2.5">
                {statusMsg + " (" + totalCount + " item(s) in cart)"}
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}