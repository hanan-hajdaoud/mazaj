import { useEffect, useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const WISHLIST_KEY = "mazaj_wishlist_items_v1";

const SCENT_FILTERS = [
  "All Scents",
  "Spiced Cinnamon",
  "Smoked Vanilla",
  "Atlas Cedarwood",
  "Roasted Fig",
  "Amber & Clove",
  "Fluted Pillar Trio",
];


const CANDLES = [
  {
    id: "cinnamon",
    name: "Spiced Cinnamon",
    price: "₪ 35",
    burnTime: "60 Hr Burn",
    size: "8 oz / 225g",
    notes: "Ceylon Bark • Crushed Cardamom • Warm Amber",
    image: "/img/cinnamon.jpg",
    alt: "Spiced Cinnamon Candle",
    objectPosition: "object-[center_25%]",
  },
  {
    id: "vanilla",
    name: "Smoked Vanilla",
    price: "₪ 30",
    burnTime: "60 Hr Burn",
    size: "8 oz / 225g",
    notes: "Madagascar Bean • Charred Birch • Tonka Bean",
    image: "/img/vanilla.jpg",
    alt: "Smoked Vanilla Candle",
  },
  {
    id: "cedarwood",
    name: "Atlas Cedarwood",
    price: "₪ 50",
    burnTime: "60 Hr Burn",
    size: "8 oz / 225g",
    notes: "Moroccan Cedar • Wild Vetiver • Smoked Moss",
    image: "/img/cedarwood.jpg",
    alt: "Atlas Cedarwood Candle",
  },
  {
    id: "fig",
    name: "Roasted Fig",
    price: "₪ 40",
    burnTime: "60 Hr Burn",
    size: "8 oz / 225g",
    notes: "Mission Fig • Crushed Leaf • Warm Sandalwood",
    image: "/img/featured-fig.jpg",
    alt: "Roasted Fig Candle",
  },
  {
    id: "amber",
    name: "Amber & Clove",
    price: "₪ 65",
    burnTime: "60 Hr Burn",
    size: "8 oz / 225g",
    notes: "Golden Amber • Clove Bud • Warm Spice",
    image: "/img/amber.jpg",
    alt: "Amber & Clove Candle",
  },
  {
    id: "pillar-trio",
    name: "Fluted Pillar Trio",
    price: "₪ 70",
    burnTime: "60 Hr Burn",
    size: "8 oz / 225g",
    notes: "Warm Beeswax • Soft Vanilla • Cedar Mist",
    image: "/img/pillar-trio.jpg",
    alt: "Fluted Pillar Trio Candle",
    objectPosition: "object-center",
  },
];

const parsePrice = (priceVal) => {
  if (typeof priceVal === "number") return priceVal;
  return Number(String(priceVal).replace(/[^\d.]/g, "")) || 0;
};

function readWishlistStorage() {
  try {
    const parsed = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeWishlistStorage(items) {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event("mazaj-wishlist-updated"));
  } catch {
    
  }
}

function Candles({ onAddToBag, onSelectCandle, items, onToggleWishlist }) {
  const [selectedScent, setSelectedScent] = useState("All Scents");
  const [addedId, setAddedId] = useState("");
  const [likedIds, setLikedIds] = useState(() => {
    const source = Array.isArray(items) ? items : readWishlistStorage();
    return source
      .map((entry) => (typeof entry === "string" ? entry : entry?.id))
      .filter(Boolean)
      .map(String);
  });

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();

  useEffect(() => {
    const syncLikedIds = () => {
      const source = Array.isArray(items) ? items : readWishlistStorage();
      const ids = source
        .map((entry) => (typeof entry === "string" ? entry : entry?.id))
        .filter(Boolean)
        .map(String);
      setLikedIds(ids);
    };

    syncLikedIds();
    window.addEventListener("storage", syncLikedIds);
    window.addEventListener("mazaj-wishlist-updated", syncLikedIds);

    return () => {
      window.removeEventListener("storage", syncLikedIds);
      window.removeEventListener("mazaj-wishlist-updated", syncLikedIds);
    };
  }, [items]);

  const searchQuery = (searchParams.get("search") || "").trim().toLowerCase();

  const visibleCandles = CANDLES.filter((candle) => {
    const matchesScent =
      selectedScent === "All Scents" || candle.name === selectedScent;
    const matchesSearch =
      !searchQuery ||
      candle.name.toLowerCase().includes(searchQuery) ||
      candle.notes.toLowerCase().includes(searchQuery);
    return matchesScent && matchesSearch;
  });

  const handleSelectFilter = (scent) => {
    setSelectedScent(scent);
    if (searchParams.has("search")) {
      setSearchParams({});
    }
  };

  const handleToggleHeart = (e, candle) => {
    e.stopPropagation();

    const candleIdStr = String(candle.id);
    const alreadyLiked = likedIds.includes(candleIdStr);

    const wishlistItem = {
      id: candle.id,
      category: "Scented Candles",
      name: candle.name,
      subtitle: `${candle.size} • ${candle.burnTime}`,
      price: parsePrice(candle.price),
      image: candle.image,
      scent: candle.name,
      size: candle.size,
    };

    const currentSaved = readWishlistStorage();
    const nextSaved = alreadyLiked
      ? currentSaved.filter((entry) => String(entry?.id) !== candleIdStr)
      : [
          wishlistItem,
          ...currentSaved.filter((entry) => String(entry?.id) !== candleIdStr),
        ];

    writeWishlistStorage(nextSaved);
    setLikedIds(nextSaved.map((entry) => String(entry.id)));

    if (typeof onToggleWishlist === "function") {
      onToggleWishlist(wishlistItem, !alreadyLiked);
    }
  };

  const handleAdd = (candle) => {
    const itemPayload = {
      id: candle.id,
      name: candle.name,
      price: parsePrice(candle.price),
      scent: candle.name,
      size: candle.size,
      image: candle.image,
    };

    if (addToCart) {
      addToCart(itemPayload, 1);
    }
    if (onAddToBag) {
      onAddToBag(itemPayload, 1);
    }

    setAddedId(candle.id);
    setTimeout(() => {
      setAddedId("");
    }, 900);
  };

  const handleCardSelect = (candleId) => {
    if (onSelectCandle) {
      onSelectCandle(candleId);
    }
    navigate(`/candle-details/${candleId}`);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      <section id="candles-section" className="w-full">
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div className="max-w-xl min-w-0">
              <span className="block text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-[#9E4722] mb-2">
                01 / SMALL BATCH APOTHECARY
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1E16] mb-3 leading-tight">
                Botanical Wax,{" "}
                <em className="italic font-medium">Fired Earth</em>
              </h1>
              <p className="text-sm md:text-base text-[#6E5649] leading-relaxed">
                Hand-poured in small batches into wheel-thrown stoneware
                vessels. Designed to burn cleanly for 60 hours.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  to="/gift-box"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold bg-[#9E4722] hover:bg-[#823819] text-[#FFFDFB] shadow-sm transition"
                >
                  <span aria-hidden="true">🎁</span>
                  <span>Build Autumn Gift Box</span>
                  <span aria-hidden="true">→</span>
                </Link>

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => handleSelectFilter("All Scents")}
                    className="px-3.5 py-2 rounded-full text-xs font-medium bg-[#FDF6F2] text-[#2C1E16] border border-[#E5D2C6] hover:border-[#9E4722] transition break-all cursor-pointer"
                  >
                    ✕ Clear search: &quot;{searchParams.get("search")}&quot;
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-md min-w-0">
              {SCENT_FILTERS.map((scent) => {
                const isActive = selectedScent === scent;
                return (
                  <button
                    key={scent}
                    type="button"
                    onClick={() => handleSelectFilter(scent)}
                    className={
                      isActive
                        ? "px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-medium bg-[#9E4722] text-white transition cursor-pointer"
                        : "px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-medium bg-[#FBF1EB] text-[#6E5649] border border-[#EAD7CC] hover:bg-[#9E4722] hover:text-white transition cursor-pointer"
                    }
                  >
                    {scent}
                  </button>
                );
              })}
            </div>
          </div>

          {visibleCandles.length === 0 ? (
            <div className="bg-[#FBF1EB] rounded-2xl border border-[#EAD7CC] p-6 sm:p-10 text-center">
              <p className="text-base font-semibold text-[#2C1E16] mb-2">
                No candles matched your search.
              </p>
              <button
                type="button"
                onClick={() => handleSelectFilter("All Scents")}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-[#9E4722] text-white hover:opacity-90 transition cursor-pointer"
              >
                Show All Candles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {visibleCandles.map((candle) => {
                const isLiked = likedIds.includes(String(candle.id));

                return (
                  <article
                    key={candle.id}
                    onClick={() => handleCardSelect(candle.id)}
                    className="bg-[#FBF1EB] rounded-2xl overflow-hidden border border-[#EAD7CC] hover:-translate-y-1.5 hover:shadow-md transition duration-300 cursor-pointer flex flex-col justify-between min-w-0"
                  >
                    <div>
                      <div className="relative h-56 sm:h-64 bg-[#E6D5C8]">
                        <span className="absolute top-3 left-3 z-10 bg-white/90 text-[#2C1E16] text-[11px] font-semibold px-3 py-1 rounded-full">
                          {candle.burnTime}
                        </span>

                        <button
                          type="button"
                          aria-label={
                            isLiked
                              ? `Remove ${candle.name} from wishlist`
                              : `Add ${candle.name} to wishlist`
                          }
                          aria-pressed={isLiked}
                          onClick={(e) => handleToggleHeart(e, candle)}
                          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center shadow-xs transition cursor-pointer ${
                            isLiked
                              ? "bg-[#9E4722] text-white"
                              : "bg-white text-[#2C1E16] hover:bg-[#FCEEE8]"
                          }`}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="w-4 h-4"
                            fill={isLiked ? "currentColor" : "none"}
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                          </svg>
                        </button>

                        <img
                          src={candle.image}
                          alt={candle.alt}
                          className={`w-full h-full object-cover ${candle.objectPosition || "object-center"}`}
                        />
                      </div>
                      <div className="p-4 sm:p-5 pb-2">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#2C1E16] min-w-0">
                            {candle.name}
                          </h3>
                          <span className="font-semibold text-[#2C1E16] shrink-0">
                            {candle.price}
                          </span>
                        </div>
                        <p className="text-xs text-[#6E5649] mb-3">
                          {candle.notes}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                      <div className="flex flex-wrap items-center justify-between pt-3 border-t border-[#EAD7CC] gap-2">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <span className="text-xs text-[#6E5649]">
                            {candle.size}
                          </span>
                          <Link
                            to={`/candle-details/${candle.id}`}
                            onClick={(e) => e.stopPropagation()}
                            className="text-xs font-semibold text-[#9E4722] hover:underline"
                          >
                            Details →
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAdd(candle);
                          }}
                          className="bg-[#EFE0D6] hover:bg-[#9E4722] hover:text-white text-[#2C1E16] text-xs font-semibold px-3.5 sm:px-4 py-2 rounded-lg transition cursor-pointer shrink-0"
                        >
                          {addedId === candle.id ? "✓ Added" : "🛍️ Add to Bag"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Candles;
