import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ headerSlot = <Header /> }) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden flex flex-col bg-cream text-espresso">
      {headerSlot}

      <main className="flex-1 w-full min-w-0">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
