import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Search, Heart, ShoppingBag, User, Menu, X, Coffee } from "lucide-react";

const LINKS = [
  { name: "Home", path: "/" },
  { name: "Mugs & Drinkware", path: "/mugs" },
  { name: "Plates & Tableware", path: "/index" },
  { name: "Scented Candles", path: "/Candles" },
  { name: "Craftsmanship & Care", path: "/account" },
];

const getCartCount = () => {
  try {
    const items = JSON.parse(localStorage.getItem("mazaj_cart")) || [];
    let total = 0;
    for (const item of items) total += Number(item.quantity) || 1;
    return total;
  } catch { return 0; }
};

export default function Header() {
  const [count, setCount] = useState(getCartCount);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sync = () => setCount(getCartCount());
    window.addEventListener("storage", sync);
    window.addEventListener("cartUpdated", sync);
    return () => { window.removeEventListener("storage", sync); window.removeEventListener("cartUpdated", sync); };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#FDF6F0] border-b border-[#EFE3D8]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-md bg-[#F5EDE3] border border-[#EADCCF] flex items-center justify-center text-[#A34824]"><Coffee size={20} /></span>
          <span className="font-serif text-2xl font-semibold text-[#2B211B]">Hearth &amp; Clay</span>
        </Link>

        <nav className="hidden lg:flex gap-7">
          {LINKS.map((l) => (
            <NavLink key={l.path} to={l.path} className={({ isActive }) => `text-[15px] ${isActive ? "text-[#A34824] font-semibold" : "text-[#4A3B32] hover:text-[#A34824]"}`}>
              {l.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-[#4A3B32]">
          <Link to="/search" className="hover:text-[#A34824]"><Search size={20} /></Link>
          <Link to="/wishlist" className="hover:text-[#A34824]"><Heart size={20} /></Link>
          <Link to="/cart" className="relative hover:text-[#A34824]">
            <ShoppingBag size={20} />
            {count > 0 && <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-[#A34824] text-white text-[10px] font-bold flex items-center justify-center">{count}</span>}
          </Link>
          <Link to="/login" className="w-9 h-9 rounded-full bg-[#A34824] text-white flex items-center justify-center"><User size={16} /></Link>
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>

      {menuOpen && (
        <nav className="lg:hidden bg-[#FDF6F0] border-t border-[#EFE3D8] px-6 py-4 flex flex-col gap-3">
          {LINKS.map((l) => <NavLink key={l.path} to={l.path} onClick={() => setMenuOpen(false)} className="text-[#4A3B32]">{l.name}</NavLink>)}
        </nav>
      )}
    </header>
  );
}