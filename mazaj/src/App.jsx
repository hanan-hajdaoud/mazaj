import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Mugs from "./pages/mugs";
import MugDetails from "./pages/mug-details";
import MugAccessories from "./pages/mug-accessories";

import PlatesIndex from "./pages/index";
import SiennaHearthSet from "./pages/sienna-hearth-set";
import StylingInspiration from "./pages/styling-inspiration";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Mugs />} />
          <Route path="mugs" element={<Mugs />} />
          <Route path="mug-details/:id" element={<MugDetails />} />
          <Route path="mug-accessories" element={<MugAccessories />} />

          <Route path="plates" element={<PlatesIndex />} />
          <Route path="sienna-hearth-set" element={<SiennaHearthSet />} />
          <Route path="styling-inspiration" element={<StylingInspiration />} />

          <Route path="*" element={<Mugs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}