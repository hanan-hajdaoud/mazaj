import { useCart } from "../hooks/useCart";

export default function ClearCartCounter({ className = "" }) {
  const { totalCount, clearCart } = useCart();

  return (
    <button
      type="button"
      onClick={clearCart}
      disabled={totalCount === 0}
      title="Reset cart counter to 0"
      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
        totalCount === 0
          ? "bg-cream text-mocha/60 border-sand cursor-not-allowed"
          : "bg-cream hover:bg-terracotta hover:text-white text-espresso border-sand cursor-pointer"
      } ${className}`}
    >
      Clear ({totalCount})
    </button>
  );
}
