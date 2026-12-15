
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const WISHLIST_KEYS = [
  "mazaj_wishlist",
  "mazaj_wishlist_items_v1",
];

const DEFAULT_WISHLIST_ITEMS = [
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
];

function resolveImg(src, fallback = "/img/about.png") {
  const raw = src || fallback;

  if (raw.startsWith("http") || raw.startsWith("data:")) {
    return raw;
  }

  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;

  const inImg = withSlash.startsWith("/img/")
    ? withSlash
    : `/img/${withSlash.replace(/^\/+/, "")}`;

  return encodeURI(inImg);
}

function readStoredWishlist(key) {
  try {
    const parsed = JSON.parse(
      localStorage.getItem(key) || "[]"
    );

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function mergeWishlistItems(...lists) {
  const result = [];
  const ids = new Set();

  for (const list of lists) {
    if (!Array.isArray(list)) continue;

    for (const item of list) {
      if (!item) continue;

      const id = String(item.id);

      if (!ids.has(id)) {
        ids.add(id);
        result.push(item);
      }
    }
  }

  return result;
}

export default function Wishlist({ items, removeItem }) {
  const { addToCart } = useCart();

  const [localItems, setLocalItems] = useState(
    DEFAULT_WISHLIST_ITEMS
  );

  const [savedItems, setSavedItems] = useState(() =>
    mergeWishlistItems(
      ...WISHLIST_KEYS.map(readStoredWishlist)
    )
  );

  const [removedIds, setRemovedIds] = useState([]);
  const [message, setMessage] = useState("");

  const activeItems = (
    Array.isArray(items)
      ? mergeWishlistItems(items, savedItems)
      : mergeWishlistItems(savedItems, localItems)
  ).filter(
    (item) => !removedIds.includes(String(item.id))
  );

  function handleRemove(id) {
    const targetId = String(id);

    if (typeof removeItem === "function") {
      removeItem(id);
    }

    setRemovedIds((prev) => [...prev, targetId]);

    setLocalItems((prev) =>
      prev.filter((item) => String(item.id) !== targetId)
    );

    setSavedItems((prev) =>
      prev.filter((item) => String(item.id) !== targetId)
    );

    for (const key of WISHLIST_KEYS) {
      try {
        if (localStorage.getItem(key) === null) continue;

        const updatedItems = readStoredWishlist(key).filter(
          (item) => String(item.id) !== targetId
        );

        localStorage.setItem(
          key,
          JSON.stringify(updatedItems)
        );
      } catch {
        // Keep the page working if storage is unavailable.
      }
    }
  }

  function handleAddToBag(product) {
    const cleanPrice =
      Number(
        String(product.price)
          .replace(/[₪$]/g, "")
          .trim()
      ) || 0;

    const cleanImg = resolveImg(
      product.image || product.imgSrc || product.img
    );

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

        <p className="text-[#6E5D55] text-[14px]">
          Curated for your table
        </p>
      </div>

      {activeItems.length === 0 ? (
        <p className="text-center text-[#6E5D55] text-base sm:text-[20px] py-12 sm:py-16">
          Your wishlist is currently empty.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-[30px]">
          {activeItems.map((item) => {
            const displayPrice =
              typeof item.price === "number"
                ? `${item.price.toFixed(2)} ₪`
                : String(item.price).replace(/[₪$]/g, "").trim() +
                  " ₪";

            const imgSrc = resolveImg(
              item.image || item.imgSrc || item.img
            );

            return (
              <div
                key={String(item.id)}
                className="flex flex-col bg-white rounded-xl p-[20px] gap-[20px]"
              >
                <div className="relative">
                  <img
                    src={imgSrc}
                    alt={item.name}
                    onError={(e) => {
                      if (
                        e.currentTarget.dataset.fallbackApplied
                      ) {
                        return;
                      }

                      e.currentTarget.dataset.fallbackApplied =
                        "1";

                      e.currentTarget.src = resolveImg(
                        "/img/about.png"
                      );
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

                <div className="flex flex-col gap-[6px]">
                  <p className="text-[#2C1E16] font-bold text-[30px]">
                    {item.name}
                  </p>

                  <div className="flex justify-between items-center">
                    <p className="text-[#6E5D55] text-[20px]">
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
