import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Mugs from "./pages/mugs";
import MugDetails from "./pages/mug-details";
import MugAccessories from "./pages/mug-accessories";

<<<<<<< HEAD
import PlatesIndex from "./pages/index";
import SiennaHearthSet from "./pages/sienna-hearth-set";
import StylingInspiration from "./pages/styling-inspiration";
=======
import Checkout from "./pages/checkout";
import Wishlist from "./pages/wishlist";
import Account from "./pages/account";
>>>>>>> 342ffb645d43a28f8521bf7947640a1d5884540b

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Mugs />} />
          <Route path="mugs" element={<Mugs />} />
          <Route path="mug-details/:id" element={<MugDetails />} />
          <Route path="mug-accessories" element={<MugAccessories />} />

<<<<<<< HEAD
          <Route path="plates" element={<PlatesIndex />} />
          <Route path="sienna-hearth-set" element={<SiennaHearthSet />} />
          <Route path="styling-inspiration" element={<StylingInspiration />} />
=======
          <Route path="checkout" element={<Checkout />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="account" element={<Account />} />
>>>>>>> 342ffb645d43a28f8521bf7947640a1d5884540b

          <Route path="*" element={<Mugs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 342ffb645d43a28f8521bf7947640a1d5884540b
