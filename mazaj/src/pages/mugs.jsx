import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fetchProducts } from "../api/mockApi";
import { useCart } from "../hooks/useCart";

const WISHLIST_KEY = "mazaj_wishlist_items_v1";

const FILTER_GROUPS = [
  { key: "size", title: "SIZE", items: ["8oz", "12oz", "16oz"].map((name) => ({ name })) },
  {
    key: "glaze",
    title: "GLAZE",
    items: [
      { name: "Terracotta Speckle", dotClass: "bg-[#A84A28]" },
      { name: "Burnt Sienna", dotClass: "bg-[#8A3B1E]" },
      { name: "Creamy Oat ", dotClass: "bg-[#EFE4D8]" },
      { name: "Olive Sage", dotClass: "bg-[#5F6B4E]" },
      { name: "Espresso Matte", dotClass: "bg-[#2B211D]" },
    ],
  },
  { key: "handle", title: "HANDLE STYLE", items: ["Classic Loop", "Thumb-Rest", "Handleless"].map((name) => ({ name })) },
];

const PILL = {
  active: "bg-[#2C221E] border-[#2C221E] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1.5 cursor-pointer",
  idle: "bg-white border border-[#E6DCD3] text-[#2C221E] text-xs px-3 py-1 rounded-full flex items-center gap-1.5 hover:border-[#9A4728] cursor-pointer",
};

const fixUrl = (src) => encodeURI((src || "/img/about.png").trim());

const readWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
  } catch {
    return [];
  }
};

export default function Mugs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = (searchParams.get("search") || "").trim().toLowerCase();

  const [mugsData, setMugsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ size: null, glaze: null, handle: null });
  const [cardGlazes, setCardGlazes] = useState({});
  const [addedMugId, setAddedMugId] = useState(null);
  const [wishlist, setWishlist] = useState(readWishlist);
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchProducts("mugs");
        if (!active) return;
        setMugsData(data);
        setCardGlazes(
          Object.fromEntries(data.filter((m) => m.glazeOptions?.length).map((m) => [m.id, m.glazeOptions[0].name]))
        );
      } catch (err) {
        if (active) setError(err.message || "Failed to load mugs");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const toggleFilter = (key, val) => setFilters((p) => ({ ...p, [key]: p[key] === val ? null : val }));

  function handleResetFilters(e) {
    e.preventDefault();
    setFilters({ size: null, glaze: null, handle: null });
    if (searchParams.has("search")) {
      const next = new URLSearchParams(searchParams);
      next.delete("search");
      setSearchParams(next);
    }
  }

  function handleQuickAdd(mug, activeGlaze) {
    const rawImg = mug.imgSrc || mug.image;
    addToCart({ ...mug, image: rawImg, imgSrc: rawImg, glaze: activeGlaze }, 1);
    setAddedMugId(mug.id);
    setTimeout(() => setAddedMugId((c) => (c === mug.id ? null : c)), 1200);
  }

  function handleToggleWishlist(mug, activeGlaze) {
    const rawImg = mug.imgSrc || mug.image;
    const exists = wishlist.some((w) => String(w.id) === String(mug.id));
    const updated = exists
      ? wishlist.filter((w) => String(w.id) !== String(mug.id))
      : [...wishlist, { ...mug, image: rawImg, imgSrc: rawImg, glaze: activeGlaze }];
    setWishlist(updated);
    try { localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated)); } catch {}
  }

  const filteredMugs = mugsData.filter((mug) => {
    if (filters.size && mug.size !== filters.size) return false;
    if (filters.glaze && !mug.glazeOptions?.some((opt) => opt.name.trim() === filters.glaze.trim())) return false;
    if (filters.handle && mug.handleStyle !== filters.handle) return false;
    if (!searchQuery) return true;
    const fields = [mug.name, mug.description, mug.category, mug.handleStyle, mug.size, mug.tailText, ...(mug.glazeOptions?.map((o) => o.name) || [])];
    return fields.some((f) => f && String(f).toLowerCase().includes(searchQuery));
  });

  const statusText = loading ? "Loading mugs..." : error || (filteredMugs.length === 0 ? "NO mugs match the selected filters." : "");

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      <div className="flex justify-end mb-4 text-xs sm:text-sm">
        <Link to="/mug-accessories" className="inline-flex items-center gap-1.5 text-[#3b2314] hover:text-[#9c5a3c] transition-colors">
          <span>Mug Accessories</span>
          <span>→</span>
        </Link>
      </div>

      <section className="hero-section flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="hero-heading min-w-0">
          <p className="kicker text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#9A4728] uppercase mb-2 leading-relaxed">
            01/SMALL-BATCH DRINKWARE ــــــ Wheel-Thrown Stoneware
          </p>
          <h1 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-normal text-[#2C221E]">
            Mugs &amp; Drinkware
          </h1>
        </div>
        <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#6E6259] min-w-0">
          Shaped on the wheel from iron-rich stoneware and finished in tactile, food-safe glazes. Designed to hold warmth in your palms through unhurried morning rituals.
        </p>
      </section>

      <section className="filter-section bg-[#F6EFE9] border border-[#EDE3DA] rounded-2xl p-4 sm:p-5 mb-6 sm:mb-8">
        <div className="filter-top flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#EAE0D6]">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <h2 className="text-xs font-semibold text-[#2C221E]">☷ Refine Collection</h2>
            <span className="pieces-count bg-white border border-[#E6DCD3] text-[#7A6F67] text-[10px] px-2 py-0.5 rounded-full">
              {filteredMugs.length} {filteredMugs.length === 1 ? "piece" : "pieces"}
            </span>
            {searchQuery && (
              <span className="bg-white border border-[#E6DCD3] text-[#2C221E] text-[10px] px-2.5 py-0.5 rounded-full break-all">
                Search: &quot;{searchParams.get("search")}&quot;
              </span>
            )}
          </div>
          <a href="#reset-filters" className="reset-link text-[11px] text-[#9A4728] hover:underline shrink-0" onClick={handleResetFilters}>
            ↻ Reset Filters
          </a>
        </div>

        <div className="filter-groups grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {FILTER_GROUPS.map((group) => (
            <div key={group.key} className="filter-group min-w-0">
              <h3 className="text-[10px] font-semibold tracking-wider text-[#8B7F77] uppercase mb-2">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => toggleFilter(group.key, item.name)}
                    className={filters[group.key] === item.name ? PILL.active : PILL.idle}
                  >
                    {item.dotClass && <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.dotClass}`} />}
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {statusText ? (
        <p className={`text-sm py-8 text-center ${error ? "text-red-600" : "text-[#6E6259]"}`}>{statusText}</p>
      ) : (
        <section className="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredMugs.map((mug) => {
            const activeGlaze = cardGlazes?.[mug.id] || mug.glazeOptions?.[0]?.name;
            const isWished = wishlist.some((w) => String(w.id) === String(mug.id));

            return (
              <article key={mug.id} className="product-card bg-white border border-[#EFE7DF] rounded-2xl p-3 flex flex-col justify-between min-w-0">
                <div>
                  <div className="product-media group relative rounded-xl overflow-hidden mb-3">
                    {mug.badge && (
                      <span className="product-badge z-10 absolute top-3 left-3 bg-[#4A4E3B] text-white text-[10px] font-medium px-2.5 py-0.5 rounded-full">
                        {mug.badge}
                      </span>
                    )}
                    <button
                      type="button"
                      aria-label="Toggle wishlist"
                      onClick={() => handleToggleWishlist(mug, activeGlaze)}
                      className="z-10 absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#9A4728] flex items-center justify-center text-sm hover:bg-white cursor-pointer"
                    >
                      {isWished ? "♥" : "♡"}
                    </button>
                    <img
                      src={fixUrl(mug.imgSrc || mug.image)}
                      alt={mug.name}
                      className="w-full h-56 sm:h-64 object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                    <div className="glaze-dots z-10 absolute bottom-3 right-3 bg-white/90 px-2 py-1 rounded-full flex items-center gap-1.5">
                      {mug.glazeOptions?.map((option) => (
                        <button
                          key={option.name}
                          type="button"
                          title={option.name}
                          aria-label={option.name}
                          onClick={() => setCardGlazes((p) => ({ ...p, [mug.id]: option.name }))}
                          className={`w-3 h-3 rounded-full ${option.dotClass} ${
                            activeGlaze === option.name ? "ring-2 ring-offset-1 ring-[#2C221E]" : "opacity-75 hover:opacity-100"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="product-header flex items-start justify-between gap-2 px-1">
                    <h3 className="font-serif-title text-base font-medium text-[#2C221E] min-w-0">{mug.name}</h3>
                    <span className="product-price text-sm font-semibold text-[#2C221E] shrink-0">{mug.price + "₪"}</span>
                  </div>
                  <p className="product-specs text-[11px] text-[#7A6F67] px-1 mt-0.5 mb-4">
                    {activeGlaze}{mug.tailText}
                  </p>
                </div>

                <div className="product-footer flex items-center justify-between gap-2 pt-3 px-1 border-t">
                  <Link to={`/mug-details/${mug.id}`} className="text-xs font-medium text-[#9A4728] hover:underline">
                    Inspect Details
                  </Link>
                  <button
                    className="quick-add-btn bg-[#F5EDE4] text-xs font-medium px-3 py-1.5 rounded-md hover:bg-[#2C221E] hover:text-white cursor-pointer"
                    type="button"
                    onClick={() => handleQuickAdd(mug, activeGlaze)}
                  >
                    {addedMugId === mug.id ? "Added ✓" : "Quick Add"}
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}