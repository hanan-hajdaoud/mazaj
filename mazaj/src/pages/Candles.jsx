import { useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const SCENT_FILTERS = [
  "All Scents",
  "Spiced Cinnamon",
  "Smoked Vanilla",
  "Atlas Cedarwood",
  "Roasted Fig",
  "Amber & Clove",
];

const CANDLES = [
  {
    id: "cinnamon",
    name: "Spiced Cinnamon",
    price: "₪ 35",
    burnTime: "60 Hr Burn",
    size: "8 oz / 225g",
    notes: "Ceylon Bark • Crushed Cardamom • Warm Amber",
    image: "/images/cinnamon.jpg",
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
    image: "/images/vanilla.jpg",
    alt: "Smoked Vanilla Candle",
  },
  {
    id: "cedarwood",
    name: "Atlas Cedarwood",
    price: "₪ 50",
    burnTime: "60 Hr Burn",
    size: "8 oz / 225g",
    notes: "Moroccan Cedar • Wild Vetiver • Smoked Moss",
    image: "/images/cedarwood.jpg",
    alt: "Atlas Cedarwood Candle",
  },
  {
    id: "fig",
    name: "Roasted Fig",
    price: "₪ 40",
    burnTime: "60 Hr Burn",
    size: "8 oz / 225g",
    notes: "Mission Fig • Crushed Leaf • Warm Sandalwood",
    image: "/images/featured-fig.jpg",
    alt: "Roasted Fig Candle",
  },
  {
    id: "amber",
    name: "Amber & Clove",
    price: "₪ 65",
    burnTime: "60 Hr Burn",
    size: "8 oz / 225g",
    notes: "Golden Amber • Clove Bud • Warm Spice",
    image: "/images/amber.jpg",
    alt: "Amber & Clove Candle",
  },
  {
    id: "pillar-trio",
    name: "Fluted Pillar Trio",
    price: "₪ 70",
    burnTime: "60 Hr Burn",
    size: "8 oz / 225g",
    notes: "Warm Beeswax • Soft Vanilla • Cedar Mist",
    image: "/images/pillar-trio.jpg",
    alt: "Fluted Pillar Trio Candle",
    objectPosition: "object-center",
  },
];

const parsePrice = (priceVal) => {
  if (typeof priceVal === "number") return priceVal;
  return Number(String(priceVal).replace(/[^\d.]/g, "")) || 0;
};

export default function Candles({ onAddToBag, onSelectCandle }) {
  const [selectedScent, setSelectedScent] = useState("All Scents");
  const [addedId, setAddedId] = useState("");
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();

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
    <div className="max-w-6xl mx-auto px-6 py-10">
      <section id="candles-section" className="max-w-6xl mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <span className="block text-xs font-semibold tracking-widest uppercase text-terracotta mb-2">
                01 / SMALL BATCH APOTHECARY
              </span>
              <h1 className="font-serif text-4xl md:text-5xl text-espresso mb-3">
                Botanical Wax, <em className="italic font-medium">Fired Earth</em>
              </h1>
              <p className="text-sm md:text-base text-mocha leading-relaxed">
                Hand-poured in small batches into wheel-thrown stoneware vessels. Designed to burn cleanly for 60 hours.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                  to="/gift-box"
                  className="inline-block px-4 py-2 rounded-full text-xs font-semibold bg-terracotta text-white hover:opacity-90 transition"
                >
                  Build Autumn Gift Box
                </Link>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => handleSelectFilter("All Scents")}
                    className="px-3 py-2 rounded-full text-xs font-medium bg-cream text-espresso border border-sand hover:border-terracotta transition"
                  >
                    ✕ Clear search: "{searchParams.get("search")}"
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-md">
              {SCENT_FILTERS.map((scent) => {
                const isActive = selectedScent === scent;
                return (
                  <button
                    key={scent}
                    type="button"
                    onClick={() => handleSelectFilter(scent)}
                    className={
                      isActive
                        ? "px-4 py-2 rounded-full text-xs font-medium bg-terracotta text-white transition"
                        : "px-4 py-2 rounded-full text-xs font-medium bg-blush text-mocha border border-sand hover:bg-terracotta hover:text-white transition"
                    }
                  >
                    {scent}
                  </button>
                );
              })}
            </div>
          </div>

          {visibleCandles.length === 0 ? (
            <div className="bg-blush rounded-2xl border border-sand p-10 text-center">
              <p className="text-base font-semibold text-espresso mb-2">
                No candles matched your search.
              </p>
              <button
                type="button"
                onClick={() => handleSelectFilter("All Scents")}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-terracotta text-white hover:opacity-90 transition"
              >
                Show All Candles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleCandles.map((candle) => (
                <article
                  key={candle.id}
                  onClick={() => handleCardSelect(candle.id)}
                  className="bg-blush rounded-2xl overflow-hidden border border-sand hover:-translate-y-1.5 hover:shadow-md transition duration-300 cursor-pointer"
                >
                  <div className="relative h-64 bg-[#E6D5C8]">
                    <span className="absolute top-3 left-3 bg-white/90 text-espresso text-[11px] font-semibold px-3 py-1 rounded-full">
                      {candle.burnTime}
                    </span>
                    <img
                      src={candle.image}
                      alt={candle.alt}
                      className={`w-full h-full object-cover ${candle.objectPosition || "object-center"}`}
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-serif text-xl font-semibold text-espresso">
                        {candle.name}
                      </h3>
                      <span className="font-semibold text-espresso">
                        {candle.price}
                      </span>
                    </div>
                    <p className="text-xs text-mocha mb-4">{candle.notes}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-sand gap-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-mocha">{candle.size}</span>
                        <Link
                          to={`/candle-details/${candle.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs font-semibold text-terracotta hover:underline"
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
                        className="bg-[#EFE0D6] hover:bg-terracotta hover:text-white text-espresso text-xs font-semibold px-4 py-2 rounded-lg transition"
                      >
                        {addedId === candle.id ? "✓ Added" : "🛍️ Add to Bag"}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
