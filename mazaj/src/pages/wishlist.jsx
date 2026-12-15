import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const WISHLIST_KEY = "mazaj_wishlist_items_v1";

export default function Wishlist({ items, removeItem }) {
  const { addToCart } = useCart();

  const [savedItems, setSavedItems] = useState(function () {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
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

  const activeItems = items || [...savedItems, ...localItems];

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
    <main className="max-w-6xl mx-auto px-6 py-10">
      {message !== "" && (
        <div className="fixed bottom-6 right-6 bg-[#2C1E16] text-white px-6 py-3 rounded-xl">
          {message}
        </div>
      )}

      <div className="mb-3">
        <Link
          to="/account"
          className="text-sm text-[#2C1E16] hover:text-[#A23E18]"
        >
          ← Account
        </Link>
      </div>

      <div className="flex justify-between items-center mb-[25px]">
        <p className="font-serif font-bold text-[#2C1E16] text-[36px]">
          Saved Wishlist
        </p>
        <p className="text-[#6E5D55] text-[14px]">Curated for your table</p>
      </div>

      {activeItems.length === 0 ? (
        <p className="text-center text-[#6E5D55] text-[20px] py-16">
          Your wishlist is currently empty.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
          {activeItems.map(function (item) {
            const displayPrice =
              typeof item.price === "number"
                ? `${item.price.toFixed(2)} ₪`
                : String(item.price).replace(/\$/g, "") + " ₪";

            return (
              <div
                key={item.id}
                className="flex flex-col bg-white rounded-xl p-[20px] gap-[20px]"
              >
                <div className="relative">
                  <img
                    src={item.image || item.imgSrc}
                    alt={item.name}
                    className="rounded-xl object-cover w-full h-[400px]"
                  />
                  <button
                    onClick={function () {
                      handleRemove(item.id);
                    }}
                    className="absolute top-3 right-3 bg-white rounded-full w-14 h-14 flex justify-center items-center text-[26px] cursor-pointer hover:bg-[#FCEEE8]"
                  >
                    ♡
                  </button>
                </div>

                <div className="flex flex-col gap-[6px]">
                  <p className="text-[#2C1E16] font-bold text-[30px]">
                    {item.name}
                  </p>
                  <div className="flex justify-between items-center">
                    <p className="text-[#6E5D55] text-[20px]">{displayPrice}</p>
                    <button
                      onClick={function () {
                        handleAddToBag(item);
                      }}
                      className="text-[#A23E18] font-medium text-[16px] hover:underline cursor-pointer"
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