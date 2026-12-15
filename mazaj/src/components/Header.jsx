import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("search") || "";
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  const { totalCount, clearCart } = useCart();

  useEffect(() => {
    setSearchQuery(searchParams.get("search") || "");
  }, [searchParams]);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/mugs?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/mugs");
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    navigate("/mugs");
  };

  return (
    <header className="w-full bg-[#fdf6f2] border-b border-[#f2e4dc] sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="font-serif text-xl font-semibold tracking-wide text-[#3b2314]"
        >
          MAZAJ
        </Link>

        <nav className="flex flex-wrap items-center gap-4 text-sm text-[#4a3222]">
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

        <div className="flex items-center gap-3">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center gap-1"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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

          <Link
            to="/wishlist"
            className="px-2.5 py-1.5 text-sm rounded-lg border border-[#ead8cd] hover:bg-[#f7ece5] text-[#3b2314]"
          >
            Wishlist
          </Link>

          <Link
            to="/account"
            className="px-2.5 py-1.5 text-sm rounded-lg border border-[#ead8cd] hover:bg-[#f7ece5] text-[#3b2314]"
          >
            Account
          </Link>

          <div className="flex items-center gap-1.5">
            <Link
              to="/cart"
              className="relative flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-[#9c5a3c] text-white hover:bg-[#82492f] transition-colors"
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
