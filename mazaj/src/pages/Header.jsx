import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Candles", href: "#candles-section" },
  { label: "Candle Details", href: "#details-section" },
  { label: "Gift Box", href: "#gift-box-section" },
  { label: "About", href: "#footer-section" },
];

export default function Header({ bagItems, onRemoveItem, onClearBag }) {
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Candles");

  const totalPrice = bagItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <header
      id="top"
      className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-sand"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        {/* شعار MAZAJ */}
        <a
          href="#top"
          onClick={() => setActiveNav("Home")}
          className="font-serif text-2xl font-semibold text-espresso shrink-0"
        >
          MAZAJ
        </a>

        {/* أزرار التنقل في المنتصف */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-6 text-xs font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeNav === link.label;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActiveNav(link.label)}
                className={`transition py-1 ${
                  isActive
                    ? "text-terracotta font-semibold border-b-2 border-terracotta"
                    : "text-mocha hover:text-espresso"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* قسم الشنطة في اليمين */}
        <div className="relative flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsBagOpen((prev) => !prev)}
            className="text-xs font-semibold text-espresso bg-blush hover:border-terracotta border border-sand px-3.5 py-1.5 rounded-full transition"
          >
            🛍️ Bag ({bagItems.length})
          </button>

          {bagItems.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onClearBag();
                setIsBagOpen(false);
              }}
              className="text-xs font-medium text-mocha hover:text-terracotta px-2.5 py-1.5 rounded-full border border-sand bg-cream transition"
            >
              Clear
            </button>
          )}

          {isBagOpen && (
            <div className="absolute right-0 top-11 w-80 bg-cream border border-sand rounded-2xl shadow-lg p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-sand pb-2">
                <h3 className="font-serif text-base font-semibold text-espresso">
                  Your Bag
                </h3>
                <button
                  type="button"
                  onClick={() => setIsBagOpen(false)}
                  className="text-xs text-mocha hover:text-espresso"
                >
                  ✕
                </button>
              </div>

              {bagItems.length === 0 ? (
                <p className="text-xs text-mocha py-4 text-center">
                  Your bag is empty.
                </p>
              ) : (
                <>
                  <ul className="max-h-56 overflow-y-auto divide-y divide-sand">
                    {bagItems.map((item) => (
                      <li
                        key={item.id}
                        className="py-2.5 flex items-center justify-between gap-2 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-espresso block">
                            {item.name}
                          </span>
                          <span className="text-mocha">₪ {item.price}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-mocha hover:text-terracotta text-[11px] font-medium"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-sand pt-3 flex items-center justify-between text-sm font-bold text-espresso">
                    <span>Total</span>
                    <span>₪ {totalPrice}</span>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
