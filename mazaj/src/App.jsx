import { useState } from "react";
import Header from "./pages/Header";
import Candles from "./pages/Candles";
import CandleDetails from "./pages/Candle-details";
import GiftBox from "./pages/Gift-box";
import Footer from "./pages/Footer";

export default function App() {
  const [bagItems, setBagItems] = useState([]);
  const [selectedCandleId, setSelectedCandleId] = useState("fig");

  const handleAddToBag = (item) => {
    const numericPrice = Number(String(item.price).replace(/[^0-9.]/g, "")) || 0;
    setBagItems((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        name: item.name,
        price: numericPrice,
      },
    ]);
  };

  const handleRemoveItem = (id) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  return (
    <div className="min-h-screen bg-cream text-espresso font-sans antialiased">
      <Header
        bagItems={bagItems}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />

      <Candles
        onAddToBag={handleAddToBag}
        onSelectCandle={(id) => setSelectedCandleId(id)}
      />
      <CandleDetails selectedCandleId={selectedCandleId} />
      <GiftBox onAddToBag={handleAddToBag} />
      <Footer />
    </div>
  );
}
