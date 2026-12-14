import { useState } from "react";
import Header from "./pages/Header";
import Candles from "./pages/Candles";
import CandleDetails from "./pages/Candle-details";
import GiftBox from "./pages/Gift-box";
import Footer from "./pages/Footer";
import { useCart } from "./hooks/useCart";

export default function App() {
  const [selectedCandleId, setSelectedCandleId] = useState("fig");
  const { items, addToCart, removeFromCart, clearCart } = useCart();

  const handleAddToBag = (item, quantity = 1) => {
    const numericPrice = Number(String(item.price).replace(/[^0-9.]/g, "")) || 0;
    addToCart(
      {
        ...item,
        price: numericPrice,
      },
      quantity
    );
  };

  return (
    <div className="min-h-screen bg-cream text-espresso font-sans antialiased">
      <Header
        bagItems={items}
        onRemoveItem={removeFromCart}
        onClearBag={clearCart}
      />

      <Candles
        onAddToBag={handleAddToBag}
        onSelectCandle={(id) => setSelectedCandleId(id)}
      />
      <CandleDetails
        selectedCandleId={selectedCandleId}
        onAddToBag={handleAddToBag}
      />
      <GiftBox onAddToBag={handleAddToBag} />
      <Footer />
    </div>
  );
}
