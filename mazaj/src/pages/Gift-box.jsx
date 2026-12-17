import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const SCENTS = [
  ["Spiced Cinnamon", "Warm & Spicy"],
  ["Smoked Vanilla", "Rich & Cozy"],
  ["Roasted Fig", "Sweet & Earthy"],
  ["Atlas Cedarwood", "Woody & Fresh"],
  ["Amber & Clove", "Resinous & Deep"],
];

const RIBBONS = [
  { id: "Terracotta", subtitle: "Raw Sienna Linen", color: "#9E4722" },
  { id: "Sage", subtitle: "Botanical Olive", color: "#5F735B" },
];

const PANEL = "bg-[#FBF1EB] rounded-2xl border border-[#EFE0D6] min-w-0";
const H2 = "font-serif font-semibold text-base sm:text-lg text-espresso";
const STRIPES = [
  "inset-x-0 top-1/2 -translate-y-1/2 h-3.5",
  "inset-y-0 left-1/2 -translate-x-1/2 w-3.5",
];

export default function GiftBox({ onAddToBag }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [selectedScents, setSelectedScents] = useState([
    "Spiced Cinnamon",
    "Smoked Vanilla",
    "Roasted Fig",
  ]);
  const [ribbon, setRibbon] = useState("Terracotta");
  const [limitNotice, setLimitNotice] = useState("");
  const [addedToBag, setAddedToBag] = useState(false);

  const activeRibbon = RIBBONS.find((r) => r.id === ribbon);

  const toggleScent = (name) => {
    setAddedToBag(false);
    const has = selectedScents.includes(name);
    if (!has && selectedScents.length >= 3) {
      setLimitNotice("You can select up to 3 scents. Unselect one first to swap.");
      return;
    }
    setSelectedScents((prev) =>
      has ? prev.filter((s) => s !== name) : [...prev, name]
    );
    setLimitNotice("");
  };

  const handleAddToBag = () => {
    if (selectedScents.length !== 3) {
      setLimitNotice(`Please select 3 scents (${selectedScents.length}/3 selected).`);
      return;
    }
    setLimitNotice("");
    setAddedToBag(true);

    const payload = {
      id: `gift-box-${ribbon.toLowerCase()}-${selectedScents.join("-")}`,
      name: `Gift Box (${ribbon})`,
      price: 118,
      scent: selectedScents.join(" + "),
      scents: selectedScents,
      ribbon,
      size: "3-Candle Trio",
      image: "/img/pillar-trio.jpg",
    };
    addToCart?.(payload, 1);
    onAddToBag?.(payload, 1);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      <section className="py-2 sm:py-6" id="gift-box-section">
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate("/candles")}
            className="px-4 py-2 rounded-full text-xs font-semibold bg-cream hover:bg-terracotta hover:text-white text-espresso border border-sand transition cursor-pointer"
          >
            ← Back to Candles
          </button>
        </div>

        <span className="block text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-terracotta mb-1">
          03 / BESPOKE GIFTING
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl text-espresso mb-2">
          Build Your Autumn Gift Box
        </h1>
        <p className="text-xs sm:text-sm text-mocha max-w-2xl mb-6 sm:mb-8 leading-relaxed">
          Curate a trio of hand-poured ceramic candles, choose your signature
          linen ribbon, and preview your bespoke keepsake box.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className={`${PANEL} lg:col-span-7 p-4 sm:p-6 md:p-7 space-y-6 sm:space-y-7`}>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className={H2}>1. Select 3 Scents</h2>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F3DFD3] text-[#9E4722] shrink-0">
                  {selectedScents.length} / 3 Selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SCENTS.map(([name, notes]) => {
                  const on = selectedScents.includes(name);
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => toggleScent(name)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl transition flex items-center justify-between gap-3 min-w-0 cursor-pointer ${
                        on
                          ? "bg-[#9E4722] text-white shadow-sm"
                          : "bg-[#FDF6F2] text-espresso border border-[#EAD7CC] hover:border-[#9E4722]"
                      }`}
                    >
                      <div className="min-w-0">
                        <strong className="block text-sm font-semibold truncate">{name}</strong>
                        <span className={`block text-xs mt-0.5 truncate ${on ? "text-white/85" : "text-mocha"}`}>
                          {notes}
                        </span>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                          on ? "border-white/80 text-[11px]" : "border-[#C8B0A2] text-mocha text-xs"
                        }`}
                      >
                        {on ? "✓" : "+"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {limitNotice && (
                <p className="mt-3 text-xs font-medium text-[#9E4722]">{limitNotice}</p>
              )}
            </div>

            <div>
              <h2 className={`${H2} mb-3.5`}>2. Choose Linen Ribbon</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {RIBBONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setRibbon(item.id);
                      setAddedToBag(false);
                    }}
                    style={ribbon === item.id ? { borderColor: item.color } : undefined}
                    className={`p-3.5 rounded-xl transition flex items-center gap-3 text-left min-w-0 cursor-pointer ${
                      ribbon === item.id
                        ? "bg-white border-2 font-semibold"
                        : "bg-[#FDF6F2] border border-[#EAD7CC] hover:border-[#9E4722]"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <div className="min-w-0">
                      <span className="block text-sm font-semibold text-espresso truncate">{item.id}</span>
                      <span className="block text-xs text-mocha truncate">{item.subtitle}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={`${PANEL} lg:col-span-5 p-4 sm:p-6 space-y-5`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold tracking-widest uppercase text-mocha">
                LIVE BOX PREVIEW
              </span>
              <div className="text-base font-bold text-[#9E4722] shrink-0">
                ₪ 118{" "}
                <span className="line-through text-xs font-normal text-mocha/70 ml-1">₪ 132</span>
              </div>
            </div>

            <div className="relative bg-white rounded-xl border border-[#EAD7CC] p-4 sm:p-5 min-h-60 flex flex-col items-center justify-center overflow-hidden">
              {STRIPES.map((pos) => (
                <div
                  key={pos}
                  className={`pointer-events-none absolute opacity-85 ${pos}`}
                  style={{ backgroundColor: activeRibbon.color }}
                />
              ))}

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full mb-4">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="bg-[#FDF8F5] border border-[#E7D4C8] rounded-lg px-2 py-2.5 sm:py-3 text-center shadow-xs min-h-16 sm:min-h-19 flex flex-col items-center justify-center min-w-0"
                  >
                    <span className="text-sm mb-1" aria-hidden="true">🕯️</span>
                    <span className="text-[11px] font-medium text-espresso truncate max-w-full">
                      {selectedScents[i] || "Empty Slot"}
                    </span>
                  </div>
                ))}
              </div>

              <div className="relative z-10 bg-white/95 border border-[#E5D2C6] px-3.5 py-1 rounded-full text-[11px] font-medium text-mocha shadow-2xs text-center">
                Wrapped in {activeRibbon.id} Linen
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="w-full py-3.5 px-4 rounded-xl bg-[#9E4722] hover:bg-[#833919] text-white font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span aria-hidden="true">🎁</span>
              <span>Add Custom Gift Box to Bag</span>
            </button>

            {addedToBag && (
              <p className="text-xs font-semibold text-espresso bg-white border border-[#EAD7CC] rounded-xl p-3 text-center wrap-break-words">
                Added to bag: {selectedScents.join(" + ")} ({activeRibbon.id} ribbon)
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
