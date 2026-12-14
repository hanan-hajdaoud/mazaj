import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Candles from "./pages/Candles";
import CandleDetails from "./pages/Candle-details";
import GiftBox from "./pages/Gift-box";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Candles />} />
          <Route path="candles" element={<Candles />} />
          <Route path="candle-details" element={<CandleDetails />} />
          <Route path="candle-details/:id" element={<CandleDetails />} />
          <Route path="gift-box" element={<GiftBox />} />
          <Route path="*" element={<Candles />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
