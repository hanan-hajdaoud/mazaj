import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const DETAILS_ITEMS = [
  {
    id: "fig",
    name: "Roasted Fig",
    price: "₪ 40",
    size: "8 oz / 225g",
    image: "/images/featured-fig.jpg",
    alt: "Roasted Fig & Sandalwood",
    firstLight: "3-4 hrs",
    waxPool: "Edge-to-Edge",
    scentThrow: "400 sq ft",
    topNote: { title: "Crushed Fig Leaf", desc: "Bright, green, and dew-kissed" },
    heartNote: { title: "Roasted Mission Fig", desc: "Honeyed, jammy warmth" },
    baseNote: { title: "Mysore Sandalwood", desc: "Creamy, grounded cedar" },
  },
  {
    id: "cinnamon",
    name: "Spiced Cinnamon",
    price: "₪ 35",
    size: "8 oz / 225g",
    image: "/images/cinnamon.jpg",
    alt: "Spiced Cinnamon Candle",
    firstLight: "3-4 hrs",
    waxPool: "Edge-to-Edge",
    scentThrow: "400 sq ft",
    topNote: { title: "Ceylon Bark", desc: "Warm, sweet, and aromatic spice" },
    heartNote: { title: "Crushed Cardamom", desc: "Cozy, slightly citrusy warmth" },
    baseNote: { title: "Warm Amber", desc: "Soft, resinous evening glow" },
  },
  {
    id: "vanilla",
    name: "Smoked Vanilla",
    price: "₪ 30",
    size: "8 oz / 225g",
    image: "/images/vanilla.jpg",
    alt: "Smoked Vanilla Candle",
    firstLight: "3-4 hrs",
    waxPool: "Edge-to-Edge",
    scentThrow: "400 sq ft",
    topNote: { title: "Madagascar Bean", desc: "Rich, creamy sweetness" },
    heartNote: { title: "Charred Birch", desc: "Gentle hearth smoke nuance" },
    baseNote: { title: "Tonka Bean", desc: "Velvety, warm finish" },
  },
  {
    id: "cedarwood",
    name: "Atlas Cedarwood",
    price: "₪ 50",
    size: "8 oz / 225g",
    image: "/images/cedarwood.jpg",
    alt: "Atlas Cedarwood Candle",
    firstLight: "3-4 hrs",
    waxPool: "Edge-to-Edge",
    scentThrow: "450 sq ft",
    topNote: { title: "Moroccan Cedar", desc: "Crisp, dry wood scent" },
    heartNote: { title: "Wild Vetiver", desc: "Earthy, fresh green touch" },
    baseNote: { title: "Smoked Moss", desc: "Calm, woody base" },
  },
  {
    id: "amber",
    name: "Amber & Clove",
    price: "₪ 65",
    size: "8 oz / 225g",
    image: "/images/amber.jpg",
    alt: "Amber & Clove Candle",
    firstLight: "3-4 hrs",
    waxPool: "Edge-to-Edge",
    scentThrow: "450 sq ft",
    topNote: { title: "Clove Bud", desc: "Warm, spiced opening" },
    heartNote: { title: "Warm Spice", desc: "Balanced autumn blend" },
    baseNote: { title: "Golden Amber", desc: "Rich, cozy warmth" },
  },
  {
    id: "pillar-trio",
    name: "Fluted Pillar Trio",
    price: "₪ 70",
    size: "8 oz / 225g",
    image: "/images/pillar-trio.jpg",
    alt: "Fluted Pillar Trio Candle",
    firstLight: "3-4 hrs",
    waxPool: "Edge-to-Edge",
    scentThrow: "450 sq ft",
    topNote: { title: "Warm Beeswax", desc: "Soft honeyed wax note" },
    heartNote: { title: "Soft Vanilla", desc: "Creamy comforting heart" },
    baseNote: { title: "Cedar Mist", desc: "Subtle woody finish" },
  },
];

const parsePrice = (priceVal) => {
  if (typeof priceVal === "number") return priceVal;
  return Number(String(priceVal).replace(/[^\d.]/g, "")) || 0;
};

export default function CandleDetails({ selectedCandleId = "fig", onAddToBag }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const initialId = id || selectedCandleId || "fig";

  const [activeId, setActiveId] = useState(initialId);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const nextId = id || selectedCandleId;
    if (nextId) {
      setActiveId(nextId);
    }
  }, [id, selectedCandleId]);

  const current =
    DETAILS_ITEMS.find((item) => item.id === activeId) || DETAILS_ITEMS[0];

  const handleSelectTab = (itemId) => {
    setActiveId(itemId);
    navigate(`/candle-details/${itemId}`);
  };

  const handleAddCurrent = () => {
    const itemPayload = {
      id: current.id,
      name: current.name,
      price: parsePrice(current.price),
      scent: current.name,
      size: current.size,
      image: current.image,
    };

    if (addToCart) {
      addToCart(itemPayload, 1);
    }
    if (onAddToBag) {
      onAddToBag(itemPayload, 1);
    }

    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-5 sm:mb-6">
        <Link
          to="/candles"
          className="text-xs font-semibold text-mocha hover:text-terracotta transition"
        >
          ← Back to Candles
        </Link>
        <Link
          to="/gift-box"
          className="text-xs font-semibold text-terracotta hover:underline"
        >
          Build Autumn Gift Box →
        </Link>
      </div>

      <section
        className="py-8 sm:py-12 md:py-16 bg-[#F5EAE4] rounded-2xl"
        id="details-section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 min-w-0">
            <img
              src={current.image}
              alt={current.alt}
              className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-2xl shadow-sm"
            />
          </div>

          <div className="lg:col-span-7 space-y-5 min-w-0">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                {DETAILS_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTab(item.id)}
                    className={
                      item.id === current.id
                        ? "px-3 py-1.5 rounded-full text-xs font-medium bg-terracotta text-white transition cursor-pointer"
                        : "px-3 py-1.5 rounded-full text-xs font-medium bg-cream text-mocha border border-sand hover:border-terracotta transition cursor-pointer"
                    }
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <span className="block text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-terracotta mb-1">
                02 / ANATOMY OF A POUR — {current.name}
              </span>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl text-espresso min-w-0">
                  60 Hours of Slow-Burn Craft
                </h1>
                <button
                  type="button"
                  onClick={handleAddCurrent}
                  className="w-full sm:w-auto bg-terracotta hover:opacity-90 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition cursor-pointer shrink-0"
                >
                  {added ? "✓ Added" : `🛍️ Add to Bag — ${current.price}`}
                </button>
              </div>
            </div>

            <div className="bg-cream p-4 rounded-xl border border-sand flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
              <div className="w-16 h-16 rounded-full border-4 border-terracotta flex items-center justify-center font-bold text-sm shrink-0">
                60h
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full text-xs text-center sm:text-left">
                <div className="min-w-0">
                  <span className="text-mocha block">First Light</span>
                  <strong className="text-espresso">{current.firstLight}</strong>
                </div>
                <div className="min-w-0">
                  <span className="text-mocha block">Wax Pool</span>
                  <strong className="text-espresso">{current.waxPool}</strong>
                </div>
                <div className="min-w-0">
                  <span className="text-mocha block">Scent Throw</span>
                  <strong className="text-espresso">{current.scentThrow}</strong>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-cream p-4 rounded-xl border border-sand min-w-0">
                <span className="text-[10px] font-bold tracking-wider uppercase text-mocha">
                  TOP NOTES
                </span>
                <h3 className="font-semibold text-sm text-espresso mt-1">
                  {current.topNote.title}
                </h3>
                <p className="text-xs text-mocha mt-1">{current.topNote.desc}</p>
              </div>
              <div className="bg-cream p-4 rounded-xl border border-sand min-w-0">
                <span className="text-[10px] font-bold tracking-wider uppercase text-mocha">
                  HEART NOTES
                </span>
                <h3 className="font-semibold text-sm text-espresso mt-1">
                  {current.heartNote.title}
                </h3>
                <p className="text-xs text-mocha mt-1">{current.heartNote.desc}</p>
              </div>
              <div className="bg-cream p-4 rounded-xl border border-sand min-w-0">
                <span className="text-[10px] font-bold tracking-wider uppercase text-mocha">
                  BASE NOTES
                </span>
                <h3 className="font-semibold text-sm text-espresso mt-1">
                  {current.baseNote.title}
                </h3>
                <p className="text-xs text-mocha mt-1">{current.baseNote.desc}</p>
              </div>
            </div>

            <div className="bg-cream p-4 rounded-xl border border-sand">
              <h3 className="text-sm font-semibold text-espresso mb-1">
                ♻️ Reusable Ceramic Vessel Care
              </h3>
              <p className="text-xs text-mocha leading-relaxed">
                Once 1/4 of wax remains, pour warm water into the vessel to lift
                the remaining wax disc, wash with mild soap, and repurpose your
                vessel.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}