import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const SCENTS = [
  {
    id: "cinnamon",
    name: "Spiced Cinnamon",
    notes: "Warm & Spicy",
    image: "/images/cinnamon.jpg",
  },
  {
    id: "vanilla",
    name: "Smoked Vanilla",
    notes: "Rich & Cozy",
    image: "/images/vanilla.jpg",
  },
  {
    id: "fig",
    name: "Roasted Fig",
    notes: "Sweet & Earthy",
    image: "/images/featured-fig.jpg",
  },
  {
    id: "cedarwood",
    name: "Atlas Cedarwood",
    notes: "Woody & Fresh",
    image: "/images/cedarwood.jpg",
  },
  {
    id: "amber",
    name: "Amber & Clove",
    notes: "Resinous & Deep",
    image: "/images/amber.jpg",
  },
];

const RIBBONS = [
  {
    id: "Terracotta",
    label: "Terracotta",
    subtitle: "Raw Sienna Linen",
    swatchClass: "bg-[#9E4722]",
    ribbonColor: "#9E4722",
    activeBorder: "border-2 border-terracotta text-terracotta font-semibold",
  },
  {
    id: "Sage",
    label: "Sage",
    subtitle: "Botanical Olive",
    swatchClass: "bg-[#5F735B]",
    ribbonColor: "#5F735B",
    activeBorder: "border-2 border-[#5F735B] text-[#5F735B] font-semibold",
  },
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
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      <section className="py-2 sm:py-6" id="gift-box-section">
        <div className="w-full">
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
            <div className="lg:col-span-7 bg-[#FBF1EB] p-4 sm:p-6 md:p-7 rounded-2xl border border-[#EFE0D6] space-y-6 sm:space-y-7 min-w-0">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h2 className="font-serif font-semibold text-base sm:text-lg text-espresso">
                    1. Select 3 Scents
                  </h2>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F3DFD3] text-[#9E4722] shrink-0">
                    {selectedScents.length} / 3 Selected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {SCENTS.map((scent) => {
                    const isSelected = selectedScents.includes(scent.name);
                    return (
                      <button
                        key={scent.id}
                        type="button"
                        onClick={() => toggleScent(scent.name)}
                        className={
                          (isSelected
                            ? "w-full text-left px-4 py-3.5 rounded-xl bg-[#9E4722] text-white shadow-sm transition flex items-center justify-between gap-3"
                            : "w-full text-left px-4 py-3.5 rounded-xl bg-[#FDF6F2] text-espresso border border-[#EAD7CC] hover:border-[#9E4722] transition flex items-center justify-between gap-3") +
                          " min-w-0 cursor-pointer"
                        }
                      >
                        <div className="min-w-0">
                          <strong className="block text-sm font-semibold truncate">
                            {scent.name}
                          </strong>
                          <span
                            className={
                              isSelected
                                ? "block text-xs text-white/85 mt-0.5 truncate"
                                : "block text-xs text-mocha mt-0.5 truncate"
                            }
                          >
                            {scent.notes}
                          </span>
                        </div>
                        <span
                          className={
                            isSelected
                              ? "w-5 h-5 rounded-full border border-white/80 flex items-center justify-center text-[11px] shrink-0"
                              : "w-5 h-5 rounded-full border border-[#C8B0A2] text-mocha flex items-center justify-center text-xs shrink-0"
                          }
                        >
                          {isSelected ? "✓" : "+"}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {limitNotice && (
                  <p className="mt-3 text-xs font-medium text-[#9E4722]">
                    {limitNotice}
                  </p>
                )}
              </div>

              <div>
                <h2 className="font-serif font-semibold text-base sm:text-lg text-espresso mb-3.5">
                  2. Choose Linen Ribbon
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {RIBBONS.map((item) => {
                    const isActive = ribbon === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setRibbon(item.id);
                          setAddedToBag(false);
                        }}
                        className={
                          (isActive
                            ? `p-3.5 rounded-xl bg-white ${item.activeBorder} transition flex items-center gap-3 text-left`
                            : "p-3.5 rounded-xl bg-[#FDF6F2] border border-[#EAD7CC] hover:border-[#9E4722] transition flex items-center gap-3 text-left") +
                          " min-w-0 cursor-pointer"
                        }
                      >
                        <span
                          className={`w-5 h-5 rounded-full shrink-0 ${item.swatchClass}`}
                        />
                        <div className="min-w-0">
                          <span className="block text-sm font-semibold text-espresso truncate">
                            {item.label}
                          </span>
                          <span className="block text-xs text-mocha truncate">
                            {item.subtitle}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FBF1EB] p-4 sm:p-6 rounded-2xl border border-[#EFE0D6] space-y-5 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-widest uppercase text-mocha">
                  LIVE BOX PREVIEW
                </span>
                <div className="text-base font-bold text-[#9E4722] shrink-0">
                  ₪ 118{" "}
                  <span className="line-through text-xs font-normal text-mocha/70 ml-1">
                    ₪ 132
                  </span>
                </div>
              </div>

              <div className="relative bg-white rounded-xl border border-[#EAD7CC] p-4 sm:p-5 min-h-60 flex flex-col items-center justify-center overflow-hidden">
                <div
                  className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-3.5 opacity-85"
                  style={{ backgroundColor: activeRibbon.ribbonColor }}
                />
                <div
                  className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-3.5 opacity-85"
                  style={{ backgroundColor: activeRibbon.ribbonColor }}
                />

                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full mb-4">
                  {[0, 1, 2].map((slotIndex) => {
                    const scentName = selectedScents[slotIndex];
                    return (
                      <div
                        key={slotIndex}
                        className="bg-[#FDF8F5] border border-[#E7D4C8] rounded-lg px-2 py-2.5 sm:py-3 text-center shadow-xs min-h-16 sm:min-h-19 flex flex-col items-center justify-center min-w-0"
                      >
                        <span className="text-sm mb-1" aria-hidden="true">
                          🕯️
                        </span>
                        <span className="text-[11px] font-medium text-espresso truncate max-w-full">
                          {scentName || "Empty Slot"}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="relative z-10 bg-white/95 border border-[#E5D2C6] px-3.5 py-1 rounded-full text-[11px] font-medium text-mocha shadow-2xs text-center">
                  Wrapped in {activeRibbon.label} Linen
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
                <p className="text-xs font-semibold text-espresso bg-white border border-[#EAD7CC] rounded-xl p-3 text-center break-words">
                  Added to bag: {selectedScents.join(" + ")} (
                  {activeRibbon.label} ribbon)
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}