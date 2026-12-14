import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Mugs from "./pages/mugs";
import MugDetails from "./pages/mug-details";
import MugAccessories from "./pages/mug-accessories";

import PlatesIndex from "./pages/index";
import SiennaHearth from "./pages/sienna-hearth-set";
import StylingInspiration from "./pages/styling-inspiration";

import Checkout from "./pages/checkout";
import Wishlist from "./pages/wishlist";
import Account from "./pages/account";

import Candles from "./pages/Candles";
import CandleDetails from "./pages/Candle-details";
import GiftBox from "./pages/Gift-box";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Mugs />} />
          <Route path="mugs" element={<Mugs />} />
          <Route path="mug-details/:id" element={<MugDetails />} />
          <Route path="mug-accessories" element={<MugAccessories />} />

          <Route path="/plates" element={<PlatesIndex />} />
          <Route path="/sienna-hearth" element={<SiennaHearth />} />
          <Route path="/styling-inspiration" element={<StylingInspiration />} />
          <Route path="candles" element={<Candles />} />
          <Route path="candle-details/:id" element={<CandleDetails />} />
          <Route path="gift-box" element={<GiftBox />} />

          <Route path="plates" element={<PlatesIndex />} />
          <Route path="sienna-hearth-set" element={<SiennaHearthSet />} />
          <Route path="styling-inspiration" element={<StylingInspiration />} />

          <Route path="checkout" element={<Checkout />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="account" element={<Account />} />

          <Route path="/candles" element={<Candles />} />
          <Route path="/candle-details" element={<CandleDetails />} />
          <Route path="/candle-details/:id" element={<CandleDetails />} />
          <Route path="/gift-box" element={<GiftBox />} />
          <Route path="*" element={<Mugs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
