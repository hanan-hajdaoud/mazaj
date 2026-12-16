import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../api/mockApi";
import { useCart } from "../hooks/useCart";

const WISHLIST_KEY = "mazaj_wishlist_items_v1";
const readWishlist = () => {
  try { return JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]"); } catch { return []; }
};

export default function MugAccessories() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedId, setAddedId] = useState(null);
  const [wishlist, setWishlist] = useState(readWishlist);
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setLoading(true);
        const data = await fetchProducts("mug-accessories");
        if (active) setItems(data);
      } catch (err) {
        if (active) setError(err.message || "Failed to load accessories");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  function handleAdd(item) {
    addToCart({ ...item, glaze: "Standard", size: "Accessory" }, 1);
    setAddedId(item.id);
    setTimeout(() => setAddedId((c) => (c === item.id ? null : c)), 1200);
  }

  function handleToggleWishlist(item) {
    const img = item.imgSrc || item.image;
    const exists = wishlist.some((w) => String(w.id) === String(item.id));
    const next = exists ? wishlist.filter((w) => String(w.id) !== String(item.id)) : [...wishlist, { ...item, image: img, imgSrc: img, glaze: "Standard", size: "Accessory" }];
    setWishlist(next);
    try { localStorage.setItem(WISHLIST_KEY, JSON.stringify(next)); } catch {}
  }

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      <div className="mb-5 sm:mb-6 text-xs sm:text-sm">
        <Link to="/mugs" className="inline-flex items-center gap-1.5 text-[#3b2314] hover:text-[#9c5a3c] transition-colors">
          <span>←</span><span>Back to Mugs</span>
        </Link>
      </div>
      <section className="accessories">
        <div className="accessories-header flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="accessories-heading min-w-0">
            <p className="section-subtitle text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#9A4728] uppercase mb-1.5">03/RITURAL COMPANIONS</p>
            <h1 className="font-serif-title text-2xl sm:text-3xl md:text-4xl font-normal text-[#2C221E]">Custom Mug Accessories</h1>
          </div>
          <p className="accessories-description max-w-sm text-xs sm:text-sm leading-relaxed text-[#6E6259] min-w-0">
            Thoughtful tactile pairings crafted to retain heat, protect surfaces, and elevate your daily brew.
          </p>
        </div>
        {loading || error ? (
          <p className={`text-sm py-8 text-center ${error ? "text-red-600" : "text-[#6E6259]"}`}>{loading ? "Loading accessories..." : error}</p>
        ) : (
          <div className="accessories-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {items.map((item) => {
              const isWished = wishlist.some((w) => String(w.id) === String(item.id));
              return (
                <article key={item.id} className="accessory-card bg-white border border-[#EFE7DF] rounded-2xl p-4 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="accessory-media group relative rounded-xl overflow-hidden mb-4">
                      <button type="button" aria-label="Toggle wishlist" onClick={() => handleToggleWishlist(item)} className="z-10 absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#9A4728] flex items-center justify-center text-sm hover:bg-white cursor-pointer">
                        {isWished ? "♥" : "♡"}
                      </button>
                      <img className="accessory-image w-full h-48 sm:h-52 object-cover transition-transform duration-300 ease-out group-hover:scale-105" src={item.imgSrc} alt={item.name} />
                    </div>
                    <p className="accessory-category text-[10px] font-semibold tracking-wider text-[#9A4728] uppercase mb-1.5">
                      <span>{item.tag || item.subtitle || item.category}</span>
                    </p>
                    <h2 className="accessory-title font-serif-title text-lg font-medium text-[#2C221E] mb-1.5">{item.name}</h2>
                    <p className="accessory-description text-xs text-[#6E6259] leading-relaxed mb-5">{item.description}</p>
                  </div>
                  <div className="accessory-footer flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F4ECE4]">
                    <span className="accessory-price text-sm font-semibold text-[#2C221E] shrink-0">{item.price + "₪"}</span>
                    <button className="add-accessory-btn bg-[#F7ECE3] text-[#8E4326] text-xs font-medium px-3.5 py-1.5 rounded-lg hover:bg-[#EFE0D3] cursor-pointer" type="button" onClick={() => handleAdd(item)}>
                      {addedId === item.id ? "Added ✓" : item.buttonLabel || "Add to Cart"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}