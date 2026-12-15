export default function Footer() {
  return (
    <footer
      className="w-full overflow-x-hidden bg-[#fdf6f2] border-t border-[#f2e4dc]"
      id="footer-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-[#4a3222] text-center sm:text-left">
        <span className="font-serif text-lg font-semibold text-[#3b2314] shrink-0">
          MAZAJ
        </span>
        <p className="max-w-md leading-relaxed">
          Handcrafted small-batch ceramic mugs, tableware & botanical candles.
        </p>
        <span className="shrink-0">© 2026 MAZAJ</span>
      </div>
    </footer>
  );
}