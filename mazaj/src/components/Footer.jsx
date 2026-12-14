export default function Footer() {
  return (
    <footer
      className="w-full bg-[#fdf6f2] border-b border-[#f2e4dc] px-4 py-3"
      id="footer-section"
    >
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-mocha">
        <span className="font-serif text-lg font-semibold text-espresso">
          MAZAJ
        </span>
        <p>
          Handcrafted small-batch ceramic mugs, tableware & botanical candles.
        </p>{" "}
        <span>© 2026 MAZAJ</span>
      </div>
    </footer>
  );
}
