import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { searchProducts } from "../api/mockApi";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("search") || "";
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const { totalCount, clearCart } = useCart();

  useEffect(() => {
    setSearchQuery(searchParams.get("search") || "");
  }, [searchParams]);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    let isCancelled = false;
    setIsSearching(true);

    searchProducts(trimmed)
      .then((matched) => {
        if (!isCancelled) {
          setResults(Array.isArray(matched) ? matched : []);
          setIsSearching(false);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setResults([]);
          setIsSearching(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [searchQuery]);

  const getCategoryPageUrl = (product, fallbackTerm = "") => {
    const cat = String(product?.category || "").toLowerCase();
    const id = String(product?.id || "").toLowerCase();
    const candleIds = [
      "cinnamon",
      "vanilla",
      "cedarwood",
      "fig",
      "amber",
      "pillar-trio",
    ];

    const queryValue = encodeURIComponent(product?.name || fallbackTerm || "");

    if (
      cat.includes("candle") ||
      Boolean(product?.burnTime) ||
      candleIds.includes(id)
    ) {
      return `/candles?search=${queryValue}`;
    }
    if (cat.includes("plate")) {
      return `/plates?search=${queryValue}`;
    }
    if (cat.includes("accessor")) {
      return `/mug-accessories?search=${queryValue}`;
    }
    return `/mugs?search=${queryValue}`;
  };

  const goToProduct = (product) => {
    if (!product) return;
    setIsDropdownOpen(false);
    navigate(getCategoryPageUrl(product, searchQuery.trim()));
  };

  const handleSearchSubmit = async (e) => {
    if (e) e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    setIsDropdownOpen(false);

    const matched =
      results.length > 0 ? results : await searchProducts(trimmed);
    const safeMatched = Array.isArray(matched) ? matched : [];

    if (safeMatched.length > 0) {
      const first = safeMatched[0];
      const allSameCategory = safeMatched.every(
        (item) =>
          String(item?.category || "").toLowerCase() ===
          String(first?.category || "").toLowerCase()
      );

      if (allSameCategory) {
        const baseUrl = getCategoryPageUrl(first, trimmed).split("?")[0];
        navigate(`${baseUrl}?search=${encodeURIComponent(trimmed)}`);
      } else {
        goToProduct(first);
      }
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setResults([]);
    setIsDropdownOpen(false);

    const listPages = ["/mugs", "/plates", "/candles", "/mug-accessories", "/accessories"];
    if (listPages.includes(location.pathname)) {
      navigate(location.pathname);
    }
  };

  return (
    <header className="w-full overflow-x-hidden bg-[#fdf6f2] border-b border-[#f2e4dc] sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 flex flex-wrap items-center justify-between gap-3 sm:gap-4 min-w-0">
        <Link
          to="/"
          className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-[#3b2314] shrink-0"
        >
          MAZAJ
        </Link>

        <nav className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs sm:text-sm text-[#4a3222] min-w-0">
          <Link to="/" className="hover:text-[#9c5a3c] transition-colors">
            Home
          </Link>
          <Link to="/mugs" className="hover:text-[#9c5a3c] transition-colors">
            Mugs
          </Link>
          <Link to="/plates" className="hover:text-[#9c5a3c] transition-colors">
            Plates
          </Link>
          <Link
            to="/candles"
            className="hover:text-[#9c5a3c] transition-colors"
          >
            Candles
          </Link>
          <Link
            to="/checkout"
            className="hover:text-[#9c5a3c] transition-colors"
          >
            Checkout
          </Link>
        </nav>

<<<<<<< HEAD
        <div className="w-full lg:w-auto flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center gap-1 flex-1 sm:flex-initial min-w-0"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full sm:w-44 md:w-56 min-w-0 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm rounded-lg border border-[#e0cbbd] bg-white text-[#3b2314] focus:outline-none focus:border-[#9c5a3c]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                title="Clear search"
                className="px-2 py-1.5 text-xs rounded-lg border border-[#e0cbbd] bg-white text-[#6e5241] hover:bg-[#f7ece5] shrink-0"
              >
                ✕
              </button>
            )}
            <button
              type="submit"
              className="px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm rounded-lg bg-[#3b2314] text-white hover:bg-[#573520] transition-colors cursor-pointer shrink-0"
=======
        <div className="flex items-center gap-3">
          <div className="relative">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-1"
>>>>>>> b7067fe5567c812cc3c2d041a038b557c8939635
            >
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
                className="px-3 py-1.5 text-sm rounded-lg border border-[#e0cbbd] bg-white text-[#3b2314] focus:outline-none focus:border-[#9c5a3c]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  title="Clear search"
                  className="px-2 py-1.5 text-xs rounded-lg border border-[#e0cbbd] bg-white text-[#6e5241] hover:bg-[#f7ece5]"
                >
                  ✕
                </button>
              )}
              <button
                type="submit"
                className="px-3 py-1.5 text-sm rounded-lg bg-[#3b2314] text-white hover:bg-[#573520] transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>

            {isDropdownOpen && searchQuery.trim() !== "" && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#e0cbbd] rounded-xl shadow-lg max-h-72 overflow-y-auto z-50">
                {isSearching ? (
                  <p className="px-3.5 py-3 text-xs text-[#6e5241]">
                    Searching...
                  </p>
                ) : results.length === 0 ? (
                  <p className="px-3.5 py-3 text-xs text-[#6e5241]">
                    No products found for "{searchQuery.trim()}"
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
                            <p className="text-xs font-semibold text-[#3b2314]">
                              {item.name}
                            </p>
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