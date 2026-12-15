import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const WISHLIST_KEY = "mazaj_wishlist_items_v1";

function resolveImg(src) {
  if (!src) return "/img/about.png";
  if (typeof src !== "string") return "/img/about.png";
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("/")) {
    return src;
  }
  return "/" + src.replace(/^\.?\//, "");
}

export default function Wishlist({ items, removeItem }) {
  const { addToCart } = useCart();

  const [savedItems, setSavedItems] = useState(function () {
    try {
      const parsed = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [localItems, setLocalItems] = useState([
    {
      id: 101,
      category: "Mugs & Drinkware",
      name: "Moss Glaze Matcha Bowl",
      subtitle: "Hand-thrown Stoneware",
      price: 48,
      image: "/img/Matcha .png",
    },
    {
      id: 102,
      category: "Plates & Tableware",
      name: "Fluted Terracotta Pitcher",
      subtitle: "Artisanal Clay Finish",
      price: 84,
      image: "/img/Terracotta .png",
    },
    {
      id: 103,
      category: "Mugs & Drinkware",
      name: "Pinched Espresso Duo",
      subtitle: "Set of 2 • Raw Clay",
      price: 42,
      image: "/img/Espresso .png",
    },
    {
      id: 104,
      category: "Scented Candles",
      name: "Wild Sage Lidded Candle",
      subtitle: "9 oz • Clean Soy Burn",
      price: 38,
      image: "/img/Candle3.png",
    },
  ]);

  const [message, setMessage] = useState("");

  const mergedItems =
    items ||
    [...savedItems, ...localItems].filter(function (item, index, arr) {
      return (
        arr.findIndex(function (other) {
          return String(other.id) === String(item.id);
        }) === index
      );
    });

  function handleRemove(id) {
    if (removeItem) {
      removeItem(id);
    } else {
      const nextSaved = savedItems.filter(function (el) {
        return String(el.id) !== String(id);
      });
      setSavedItems(nextSaved);
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(nextSaved));

      const updatedItems = localItems.filter(function (el) {
        return String(el.id) !== String(id);
      });
      setLocalItems(updatedItems);
    }
  }

  function handleAddToBag(product) {
    const cleanPrice =
      Number(String(product.price ?? "").replace(/[₪$]/g, "").trim()) || 0;
    const cleanImg = resolveImg(product.image || product.imgSrc || product.img);

    addToCart(
      {
        ...product,
        image: cleanImg,
        imgSrc: cleanImg,
        price: cleanPrice,
        glaze: product.glaze || "Standard",
        size: product.size || "Standard",
      },
      1
    );

    setMessage("Added " + product.name + " to Bag!");
    setTimeout(() => setMessage(""), 3000);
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

      {mergedItems.length === 0 ? (
        <p className="text-center text-[#6E5D55] text-base sm:text-[20px] py-12 sm:py-16">
          Your wishlist is currently empty.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-[30px]">
          {mergedItems.map((item) => {
            const displayPrice =
              typeof item.price === "number"
                ? `${item.price.toFixed(2)} ₪`
                : String(item.price ?? "").replace(/\$/g, "") + " ₪";
            const imgSrc = resolveImg(item.image || item.imgSrc || item.img);

            return (
              <div
                key={item.id}
                className="flex flex-col bg-white rounded-xl p-4 sm:p-[20px] gap-4 sm:gap-[20px] min-w-0"
              >
                <div className="relative">
                  <img
                    src={imgSrc}
                    alt={item.name}
                    onError={(e) => {
                      if (e.currentTarget.dataset.fallbackApplied) return;
                      e.currentTarget.dataset.fallbackApplied = "1";
                      e.currentTarget.src = "/img/about.png";
                    }}
                    className="rounded-xl object-cover w-full h-64 sm:h-80 md:h-[400px]"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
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
                      onClick={() => handleAddToBag(item)}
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