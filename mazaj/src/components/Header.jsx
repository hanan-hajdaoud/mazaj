import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "Mugs & Drinkware", to: "/mugs" },
  { label: "Plates & Tableware", to: "/plates" },
  { label: "Scented Candles", to: "/candles" },
  { label: "Craftsmanship & Care", to: "/care" },
];

export default function Header({ cartCount = 2, onSearch }) {
  const { pathname } = useLocation();
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="w-full bg-[#fdf6f2] border-b border-[#f2e4dc] px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 flex-wrap">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="w-8 h-8 rounded bg-[#f5ece5] text-[#9e3f16] flex items-center justify-center font-bold">●</span>
          <span className="font-serif text-lg font-semibold text-[#1e1b18] whitespace-nowrap">Mazaj</span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm font-medium flex-wrap">
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`whitespace-nowrap transition-colors ${
                pathname === item.to ? "text-[#9e3f16] font-semibold" : "text-[#4a433e] hover:text-[#9e3f16]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0 text-[#1e1b18]">
<<<<<<< HEAD
          <button type="button" onClick={() => setShowSearch((s) => !s)} aria-label="Search" className="p-1 hover:text-[#9e3f16]">🔍</button>
=======
>>>>>>> 46537a6d386ce7f029bbf300da3636269d5569e8
          <Link to="/wishlist" aria-label="Wishlist" className="p-1 hover:text-[#9e3f16]">♡</Link>
          <Link to="/cart" aria-label="Cart" className="relative p-1 hover:text-[#9e3f16]">
            🛍️
            <span className="-top-1 -right-1.5 absolute min-w-[18px] h-[18px] px-1 rounded-full bg-[#9e3f16] text-white text-[11px] font-bold flex items-center justify-center">{cartCount}</span>
          </Link>
          <Link to="/account" aria-label="Account" className="w-8 h-8 rounded-full bg-[#9e3f16] text-white flex items-center justify-center text-sm hover:opacity-90">👤</Link>
        </div>
      </div>

      {showSearch && (
        <div className="max-w-7xl mx-auto mt-3 pt-2 border-t border-[#f2e4dc]">
          <input
            type="text"
            placeholder="Search products..."
            onChange={(e) => onSearch?.(e.target.value)}
            className="w-full sm:w-80 px-3 py-1.5 text-sm rounded border border-[#e3d2c8] bg-white focus:outline-none focus:border-[#9e3f16]"
          />
        </div>
      )}
    </header>
  );
}