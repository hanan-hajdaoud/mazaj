
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  useNavigate,
  useLocation
} from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";

import Mugs from "./pages/mugs";
import MugDetails from "./pages/mug-details";
import MugAccessories from "./pages/mug-accessories";

import Candles from "./pages/Candles";
import CandleDetails from "./pages/Candle-details";
import GiftBox from "./pages/Gift-box";

import PlatesIndex from "./pages/index";
import SiennaHearth from "./pages/sienna-hearth-set";
import StylingInspiration from "./pages/styling-inspiration";


import Checkout from "./pages/checkout";
import Wishlist from "./pages/wishlist";
import Account from "./pages/account";

function HomePage() {

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  function goToPage(name) {
    navigate(name === "home" ? "/" : "/" + name);
  }

  useEffect(() => {
    const selected = new URLSearchParams(location.search).get("category");

    if (selected) {
      setCategory(selected);
      setSearch("");
    }

    const section = location.hash.slice(1);

    if (section === "search") {
      document.getElementById("products")?.scrollIntoView();
      document.querySelector("#products input")?.focus();
    }
    else if (section) {
      document.getElementById(section)?.scrollIntoView();
    }
    else {
      window.scrollTo(0, 0);
    }

  }, [location]);

  return (
    <Home
      goToPage={goToPage}
      category={category}
      setCategory={setCategory}
      search={search}
      setSearch={setSearch}
    />
  );
}

import Candles from "./pages/Candles";
import CandleDetails from "./pages/Candle-details";
import GiftBox from "./pages/Gift-box";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Layout />}>

          <Route index element={<HomePage />} />
            <Route path="home" element={<HomePage />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />

          <Route path="mugs" element={<Mugs />} />
          <Route path="mug-details" element={<MugDetails />} />
          <Route path="mug-details/:id" element={<MugDetails />} />
          <Route path="mug-accessories" element={<MugAccessories />} />
          <Route path="accessories" element={<MugAccessories />} />

          <Route path="/plates" element={<PlatesIndex />} />
          <Route path="/sienna-hearth" element={<SiennaHearth />} />
          <Route path="/styling-inspiration" element={<StylingInspiration />} />

          
          <Route path="plates" element={<PlatesIndex />} />
          <Route path="sienna-hearth-set" element={<SiennaHearthSet />} />
          <Route path="styling-inspiration" element={<StylingInspiration />} />
          <Route path="candles" element={<Candles />} />
          <Route path="candle-details/:id" element={<CandleDetails />} />
          <Route path="gift-box" element={<GiftBox />} />

          
          <Route path="candles" element={<Candles />} />
          <Route path="candle-details" element={<CandleDetails />} />
          <Route path="candle-details/:id" element={<CandleDetails />} />
          <Route path="gift-box" element={<GiftBox />} />
          <Route path="care" element={<StylingInspiration />} />

          
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="account" element={<Account />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="cart" element={<Checkout />} />

          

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