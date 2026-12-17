import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const COMMON = {
  size: "8 oz / 225g",
  firstLight: "3-4 hrs",
  waxPool: "Edge-to-Edge",
  scentThrow: "400 sq ft",
};

const NOTE_LABELS = ["TOP NOTES", "HEART NOTES", "BASE NOTES"];

const DETAILS_ITEMS = [
  {
    ...COMMON, id: "fig", name: "Roasted Fig", price: 40,
    image: "/img/featured-fig.jpg", alt: "Roasted Fig & Sandalwood",
    notes: [
      ["Crushed Fig Leaf", "Bright, green, and dew-kissed"],
      ["Roasted Mission Fig", "Honeyed, jammy warmth"],
      ["Mysore Sandalwood", "Creamy, grounded cedar"],
    ],
  },
  {
    ...COMMON, id: "cinnamon", name: "Spiced Cinnamon", price: 35,
    image: "/img/cinnamon.jpg", alt: "Spiced Cinnamon Candle",
    notes: [
      ["Ceylon Bark", "Warm, sweet, and aromatic spice"],
      ["Crushed Cardamom", "Cozy, slightly citrusy warmth"],
      ["Warm Amber", "Soft, resinous evening glow"],
    ],
  },
  {
    ...COMMON, id: "vanilla", name: "Smoked Vanilla", price: 30,
    image: "/img/vanilla.jpg", alt: "Smoked Vanilla Candle",
    notes: [
      ["Madagascar Bean", "Rich, creamy sweetness"],
      ["Charred Birch", "Gentle hearth smoke nuance"],
      ["Tonka Bean", "Velvety, warm finish"],
    ],
  },
  {
    ...COMMON, id: "cedarwood", name: "Atlas Cedarwood", price: 50,
    image: "/img/cedarwood.jpg", alt: "Atlas Cedarwood Candle",
    scentThrow: "450 sq ft",
    notes: [
      ["Moroccan Cedar", "Crisp, dry wood scent"],
      ["Wild Vetiver", "Earthy, fresh green touch"],
      ["Smoked Moss", "Calm, woody base"],
    ],
  },
  {
    ...COMMON, id: "amber", name: "Amber & Clove", price: 65,
    image: "/img/amber.jpg", alt: "Amber & Clove Candle",
    scentThrow: "450 sq ft",
    notes: [
      ["Clove Bud", "Warm, spiced opening"],
      ["Warm Spice", "Balanced autumn blend"],
      ["Golden Amber", "Rich, cozy warmth"],
    ],
  },
  {
    ...COMMON, id: "pillar-trio", name: "Fluted Pillar Trio", price: 70,
    image: "/img/pillar-trio.jpg", alt: "Fluted Pillar Trio Candle",
    scentThrow: "450 sq ft",
    notes: [
      ["Warm Beeswax", "Soft honeyed wax note"],
      ["Soft Vanilla", "Creamy comforting heart"],
      ["Cedar Mist", "Subtle woody finish"],
    ],
  },
];

export default function CandleDetails({ selectedCandleId = "fig", onAddToBag }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const activeId = id || selectedCandleId;
  const current =
    DETAILS_ITEMS.find((item) => item.id === activeId) || DETAILS_ITEMS[0];

  const handleAddCurrent = () => {
    const payload = {
      id: current.id,
      name: current.name,
      price: current.price,
      scent: current.name,
      size: current.size,
      image: current.image,
    };
    addToCart?.(payload, 1);
    onAddToBag?.(payload, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      <section className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-5 min-w-0">
            <img
              src={current.image} alt={current.alt}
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
                    onClick={() => navigate(`/candle-details/${item.id}`)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${item.id === current.id? "bg-terracotta text-white" : "bg-cream text-mocha border border-sand hover:border-terracotta" }`}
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
                  {added ? "✓ Added" : `🛍️ Add to Bag — ₪ ${current.price}`}
                </button>
              </div>
            </div>

            <div className="bg-cream p-4 rounded-xl border border-sand flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
              <div className="w-16 h-16 rounded-full border-4 border-terracotta flex items-center justify-center font-bold text-sm shrink-0">
                60h
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full text-xs text-center sm:text-left">
                {[
                  ["First Light", current.firstLight],
                  ["Wax Pool", current.waxPool],
                  ["Scent Throw", current.scentThrow],
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0">
                    <span className="text-mocha block">{label}</span>
                    <strong className="text-espresso">{value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {current.notes.map(([title, desc], i) => (
                <div key={NOTE_LABELS[i]} className="bg-cream p-4 rounded-xl border border-sand min-w-0">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-mocha">
                    {NOTE_LABELS[i]}
                  </span>
                  <h3 className="font-semibold text-sm text-espresso mt-1">{title}</h3>
                  <p className="text-xs text-mocha mt-1">{desc}</p>
                </div>
              ))}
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
