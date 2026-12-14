import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "../pages/Footer";

export default function Layout({ headerSlot = <Header /> }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-espresso">
      {headerSlot}

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
