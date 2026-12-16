import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { searchProducts } from "../api/mockApi";
import { useCart } from "../hooks/useCart";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Mugs", to: "/mugs" },
  { label: "Plates", to: "/plates" },
  { label: "Candles", to: "/candles" },
  { label: "Checkout", to: "/checkout" },
];

const CANDLE_IDS = new Set(["cinnamon", "vanilla", "cedarwood", "fig", "amber", "pillar-trio"]);
const LIST_PAGES = ["/mugs", "/plates", "/candles", "/mug-accessories", "/accessories"];

function getCategoryUrl(product, term) {
  const cat = String(product?.category || "").toLowerCase();
  const id = String(product?.id || "").toLowerCase();

  const base =
    cat.includes("candle") || Boolean(product?.burnTime) || CANDLE_IDS.has(id)
      ? "/candles"
      : cat.includes("plate")
      ? "/plates"
      : cat.includes("accessor")
      ? "/mug-accessories"
      : "/mugs";

  return `${base}?search=${encodeURIComponent(term)}`;
}

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const { totalCount, clearCart } = useCart();
  const trimmedQuery = searchQuery.trim();

  useEffect(() => {
    setSearchQuery(searchParams.get("search") || "");
  }, [searchParams]);

  useEffect(() => {
    if (!trimmedQuery) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    let cancelled = false;
    setIsSearching(true);

    searchProducts(trimmedQuery)
      .then((matched) => {
        if (!cancelled) setResults(Array.isArray(matched) ? matched : []);
      })
      .catch(() => {
        if (!cancelled) setResults([]);
      })
      .finally(() => {
        if (!cancelled) setIsSearching(false);
      });

    return () => {
      cancelled = true;
    };
  }, [trimmedQuery]);

  const goToProduct = (product) => {
    if (!product) return;
    setIsDropdownOpen(false);
    navigate(getCategoryUrl(product, product.name || trimmedQuery));
  };

  const handleSearchSubmit = async (e) => {
    e?.preventDefault();
    if (!trimmedQuery) return;
    setIsDropdownOpen(false);

    const matched = results.length > 0 ? results : await searchProducts(trimmedQuery);
    const list = Array.isArray(matched) ? matched : [];
    if (list.length === 0) return;

    const first = list[0];
    const firstCat = String(first?.category || "").toLowerCase();
    const sameCat = list.every((item) => String(item?.category || "").toLowerCase() === firstCat);

    navigate(sameCat ? getCategoryUrl(first, trimmedQuery) : getCategoryUrl(first, first.name || trimmedQuery));
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setResults([]);
    setIsDropdownOpen(false);
    if (LIST_PAGES.includes(location.pathname)) navigate(location.pathname);
  };

  return (
    <header className="w-full bg-[#fdf6f2] border-b border-[#f2e4dc] sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 flex flex-wrap items-center justify-between gap-3 sm:gap-4 min-w-0">
        <Link to="/" className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-[#3b2314] shrink-0">
          MAZAJ
        </Link>

        <nav className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs sm:text-sm text-[#4a3222] min-w-0">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="hover:text-[#9c5a3c] transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="w-full lg:w-auto flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
          <div className="relative flex-1 sm:flex-initial min-w-0">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-1 min-w-0">
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsDropdownOpen(true)}
                onBlur={() => setTimeout(() => setIsDropdownOpen(false), 180)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsDropdownOpen(true);
                }}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full sm:w-44 md:w-56 min-w-0 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm rounded-lg border border-[#e0cbbd] bg-white text-[#3b2314] focus:outline-none focus:border-[#9c5a3c]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  title="Clear search"
                  className="px-2 py-1.5 text-xs rounded-lg border border-[#e0cbbd] bg-white text-[#6e5241] hover:bg-[#f7ece5] shrink-0 cursor-pointer"
                >
                  ✕
                </button>
              )}
              <button
                type="submit"
                className="px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm rounded-lg bg-[#3b2314] text-white hover:bg-[#573520] transition-colors cursor-pointer shrink-0"
              >
                Search
              </button>
            </form>

            {isDropdownOpen && trimmedQuery !== "" && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#e0cbbd] rounded-xl shadow-lg max-h-72 overflow-y-auto z-50">
                {isSearching ? (
                  <p className="px-3.5 py-3 text-xs text-[#6e5241]">Searching...</p>
                ) : results.length === 0 ? (
                  <p className="px-3.5 py-3 text-xs text-[#6e5241]">
                    No products found for &quot;{trimmedQuery}&quot;
                  </p>
                ) : (
                  <ul className="divide-y divide-[#f2e4dc]">
                    {results.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseDown={() => goToProduct(item)}
                          className="w-full text-left px-3.5 py-2.5 hover:bg-[#fdf6f2] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <div>
                            <p className="text-xs font-semibold text-[#3b2314]">{item.name}</p>
                            <p className="text-[11px] text-[#6e5241] capitalize">
                              {item.subCategory || item.category}
                            </p>
                          </div>
                          {item.price != null && (
                            <span className="text-xs font-semibold text-[#9c5a3c] shrink-0">
                              {item.price} ₪
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <Link
            to="/wishlist"
            className="px-2.5 py-1.5 text-xs sm:text-sm rounded-lg border border-[#ead8cd] hover:bg-[#f7ece5] text-[#3b2314] shrink-0"
          >
            Wishlist
          </Link>

          <Link
            to="/account"
            className="px-2.5 py-1.5 text-xs sm:text-sm rounded-lg border border-[#ead8cd] hover:bg-[#f7ece5] text-[#3b2314] shrink-0"
          >
            Account
          </Link>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              to="/cart"
              className="relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-[#9c5a3c] text-white hover:bg-[#82492f] transition-colors"
            >
              <span>Cart</span>
              <span
                data-testid="cart-count"
                className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-bold rounded-full bg-white text-[#3b2314]"
              >
                {totalCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={clearCart}
              disabled={totalCount === 0}
              title="Reset cart counter to 0"
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                totalCount === 0
                  ? "bg-[#fdf6f2] text-[#9b8273] border-[#ead8cd] cursor-not-allowed"
                  : "bg-white text-[#3b2314] border-[#e0cbbd] hover:bg-[#f7ece5] cursor-pointer"
              }`}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}