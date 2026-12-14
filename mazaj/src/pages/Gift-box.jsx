import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const SCENTS = [
  { id: "cinnamon", name: "Spiced Cinnamon", notes: "Warm & Spicy" },
  { id: "vanilla", name: "Smoked Vanilla", notes: "Rich & Cozy" },
  { id: "fig", name: "Roasted Fig", notes: "Sweet & Earthy" },
  { id: "cedarwood", name: "Atlas Cedarwood", notes: "Woody & Fresh" },
  { id: "amber", name: "Amber & Clove", notes: "Spiced & Warm" },
];

const RIBBONS = [
  { id: "Terracotta", label: "Terracotta", badgeClass: "bg-[#9E4722] text-white" },
  { id: "Sage", label: "Sage", badgeClass: "bg-[#6B7F6E] text-white" },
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

  const toggleScent = (scentName) => {
    setAddedToBag(false);
    if (selectedScents.includes(scentName)) {
      setSelectedScents((prev) => prev.filter((item) => item !== scentName));
      setLimitNotice("");
      return;
    }

    if (selectedScents.length >= 3) {
      setLimitNotice("You can select up to 3 scents. Unselect one first to swap.");
      return;
    }

    setSelectedScents((prev) => [...prev, scentName]);
    setLimitNotice("");
  };

  const handleAddToBag = () => {
    if (selectedScents.length !== 3) {
      setLimitNotice(`Please select 3 scents (${selectedScents.length}/3 selected).`);
      return;
    }
    setLimitNotice("");
    setAddedToBag(true);

    const giftPayload = {
      id: `gift-box-${ribbon.toLowerCase()}-${selectedScents.join("-")}`,
      name: `Gift Box (${ribbon})`,
      price: 118,
      scent: selectedScents.join(" + "),
      scents: selectedScents,
      ribbon,
      size: "3-Candle Trio",
      image: "/images/pillar-trio.jpg",
    };

    if (addToCart) {
      addToCart(giftPayload, 1);
    }
    if (onAddToBag) {
      onAddToBag(giftPayload, 1);
    }
  };

  const activeRibbon = RIBBONS.find((r) => r.id === ribbon) || RIBBONS[0];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <section className="py-12" id="gift-box-section">
        <div className="max-w-6xl mx-auto px-5">
          <div className="mb-6">
            <button
              type="button"
              onClick={() => navigate("/candles")}
              className="px-4 py-2 rounded-full text-xs font-semibold bg-cream hover:bg-terracotta hover:text-white text-espresso border border-sand transition"
            >
              ← Back to Candles
            </button>
          </div>

          <span className="block text-xs font-semibold tracking-widest uppercase text-terracotta mb-1">
            03 / BESPOKE GIFTING
          </span>
          <h1 className="font-serif text-3xl md:text-4xl text-espresso mb-2">
            Build Your Autumn Gift Box
          </h1>
          <p className="text-sm text-mocha max-w-2xl mb-8">
            Curate a trio of hand-poured ceramic candles, choose your signature linen ribbon, and preview your bespoke keepsake box.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-blush p-6 rounded-2xl border border-sand space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-base text-espresso">
                    1. Select 3 Scents
                  </h3>
                  <span className="text-xs font-semibold text-terracotta">
                    {selectedScents.length} / 3 selected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SCENTS.map((scent) => {
                    const isSelected = selectedScents.includes(scent.name);
                    return (
                      <button
                        key={scent.id}
                        type="button"
                        onClick={() => toggleScent(scent.name)}
                        className={
                          isSelected
                            ? "text-left p-4 rounded-xl bg-terracotta text-white transition"
                            : "text-left p-4 rounded-xl bg-cream text-espresso border border-sand hover:border-terracotta transition"
                        }
                      >
                        <strong className="block text-sm">{scent.name}</strong>
                        <span
                          className={
                            isSelected
                              ? "text-xs opacity-90"
                              : "text-xs text-mocha"
                          }
                        >
                          {scent.notes}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {limitNotice && (
                  <p className="mt-3 text-xs font-medium text-terracotta">
                    {limitNotice}
                  </p>
                )}
              </div>

              <div>
                <h3 className="font-semibold text-base text-espresso mb-3">
                  2. Choose Linen Ribbon
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {RIBBONS.map((item) => {
                    const isActive = ribbon === item.id;
                    const activeClasses =
                      item.id === "Sage"
                        ? "p-3 rounded-xl bg-cream border-2 border-[#6B7F6E] font-semibold text-sm text-[#6B7F6E]"
                        : "p-3 rounded-xl bg-cream border-2 border-terracotta font-semibold text-sm text-terracotta";

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setRibbon(item.id);
                          setAddedToBag(false);
                        }}
                        className={
                          isActive
                            ? activeClasses
                            : "p-3 rounded-xl bg-cream border border-sand text-sm text-mocha hover:border-terracotta transition"
                        }
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-blush p-6 rounded-2xl border border-sand space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider uppercase text-mocha">
                  CURATED TRIO BOX
                </span>
                <div className="text-lg font-bold text-espresso">
                  ₪ 118{" "}
                  <span className="line-through text-sm font-normal text-mocha">
                    ₪ 130
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-mocha">
                <span>Selected Ribbon:</span>
                <span className={`px-2.5 py-1 rounded-full font-semibold ${activeRibbon.badgeClass}`}>
                  {activeRibbon.label}
                </span>
              </div>

              <div className="bg-cream border-2 border-dashed border-[#D8C2B5] rounded-xl p-5 min-h-45 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
                {selectedScents.length > 0 ? (
                  selectedScents.map((scentName) => (
                    <div
                      key={scentName}
                      className="bg-white px-3 py-2 rounded-lg shadow-sm text-sm font-semibold text-espresso"
                    >
                      {scentName}
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-mocha text-center">
                    No scents selected yet. Pick up to 3 scents on the left.
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className="w-full py-3.5 rounded-xl bg-terracotta hover:bg-terracottaDark text-white font-semibold text-sm transition"
              >
                🛍️ Add Custom Gift Box to Bag
              </button>

              {addedToBag && (
                <p className="text-xs font-semibold text-espresso bg-cream border border-sand rounded-xl p-3 text-center">
                  Added to bag: {selectedScents.join(" + ")} ({activeRibbon.label} ribbon)
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
