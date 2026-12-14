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

<<<<<<< HEAD
export default function Candles({ onAddToBag, onSelectCandle }) {
=======
function Candles({ onAddToBag, onSelectCandle }) {
>>>>>>> 6081f155e0b93b829d79efd5b86f0279da52ec82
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
<<<<<<< HEAD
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
=======
              <span className="block text-xs font-semibold tracking-widest uppercase text-[#9E4722] mb-2">
                01 / SMALL BATCH APOTHECARY
              </span>
              <h1 className="font-serif text-4xl md:text-5xl text-[#2C1E16] mb-3">
                Botanical Wax, <em className="italic font-medium">Fired Earth</em>
              </h1>
              <p className="text-sm md:text-base text-[#6E5649] leading-relaxed">
                Hand-poured in small batches into wheel-thrown stoneware vessels. Designed to burn cleanly for 60 hours.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  to="/gift-box"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#9E4722] hover:bg-[#823819] text-[#FFFDFB] shadow-sm transition"
                >
                  <span aria-hidden="true">🎁</span>
                  <span>Build Autumn Gift Box</span>
                  <span aria-hidden="true">→</span>
                </Link>

>>>>>>> 6081f155e0b93b829d79efd5b86f0279da52ec82
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => handleSelectFilter("All Scents")}
<<<<<<< HEAD
                    className="px-3 py-2 rounded-full text-xs font-medium bg-cream text-espresso border border-sand hover:border-terracotta transition"
=======
                    className="px-3.5 py-2 rounded-full text-xs font-medium bg-[#FDF6F2] text-[#2C1E16] border border-[#E5D2C6] hover:border-[#9E4722] transition"
>>>>>>> 6081f155e0b93b829d79efd5b86f0279da52ec82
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
<<<<<<< HEAD
                        ? "px-4 py-2 rounded-full text-xs font-medium bg-terracotta text-white transition"
                        : "px-4 py-2 rounded-full text-xs font-medium bg-blush text-mocha border border-sand hover:bg-terracotta hover:text-white transition"
=======
                        ? "px-4 py-2 rounded-full text-xs font-medium bg-[#9E4722] text-white transition"
                        : "px-4 py-2 rounded-full text-xs font-medium bg-[#FBF1EB] text-[#6E5649] border border-[#EAD7CC] hover:bg-[#9E4722] hover:text-white transition"
>>>>>>> 6081f155e0b93b829d79efd5b86f0279da52ec82
                    }
                  >
                    {scent}
                  </button>
                );
              })}
            </div>
          </div>

          {visibleCandles.length === 0 ? (
<<<<<<< HEAD
            <div className="bg-blush rounded-2xl border border-sand p-10 text-center">
              <p className="text-base font-semibold text-espresso mb-2">
=======
            <div className="bg-[#FBF1EB] rounded-2xl border border-[#EAD7CC] p-10 text-center">
              <p className="text-base font-semibold text-[#2C1E16] mb-2">
>>>>>>> 6081f155e0b93b829d79efd5b86f0279da52ec82
                No candles matched your search.
              </p>
              <button
                type="button"
                onClick={() => handleSelectFilter("All Scents")}
<<<<<<< HEAD
                className="px-4 py-2 rounded-full text-xs font-semibold bg-terracotta text-white hover:opacity-90 transition"
=======
                className="px-4 py-2 rounded-full text-xs font-semibold bg-[#9E4722] text-white hover:opacity-90 transition"
>>>>>>> 6081f155e0b93b829d79efd5b86f0279da52ec82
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
<<<<<<< HEAD
                  className="bg-blush rounded-2xl overflow-hidden border border-sand hover:-translate-y-1.5 hover:shadow-md transition duration-300 cursor-pointer"
                >
                  <div className="relative h-64 bg-[#E6D5C8]">
                    <span className="absolute top-3 left-3 bg-white/90 text-espresso text-[11px] font-semibold px-3 py-1 rounded-full">
=======
                  className="bg-[#FBF1EB] rounded-2xl overflow-hidden border border-[#EAD7CC] hover:-translate-y-1.5 hover:shadow-md transition duration-300 cursor-pointer"
                >
                  <div className="relative h-64 bg-[#E6D5C8]">
                    <span className="absolute top-3 left-3 bg-white/90 text-[#2C1E16] text-[11px] font-semibold px-3 py-1 rounded-full">
>>>>>>> 6081f155e0b93b829d79efd5b86f0279da52ec82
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
<<<<<<< HEAD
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
=======
                      <h3 className="font-serif text-xl font-semibold text-[#2C1E16]">
                        {candle.name}
                      </h3>
                      <span className="font-semibold text-[#2C1E16]">
                        {candle.price}
                      </span>
                    </div>
                    <p className="text-xs text-[#6E5649] mb-4">{candle.notes}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-[#EAD7CC] gap-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#6E5649]">{candle.size}</span>
                        <Link
                          to={`/candle-details/${candle.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs font-semibold text-[#9E4722] hover:underline"
>>>>>>> 6081f155e0b93b829d79efd5b86f0279da52ec82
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
<<<<<<< HEAD
                        className="bg-[#EFE0D6] hover:bg-terracotta hover:text-white text-espresso text-xs font-semibold px-4 py-2 rounded-lg transition"
=======
                        className="bg-[#EFE0D6] hover:bg-[#9E4722] hover:text-white text-[#2C1E16] text-xs font-semibold px-4 py-2 rounded-lg transition"
>>>>>>> 6081f155e0b93b829d79efd5b86f0279da52ec82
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
<<<<<<< HEAD
}
=======
}

export default Candles;
>>>>>>> 6081f155e0b93b829d79efd5b86f0279da52ec82
