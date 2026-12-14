import { Outlet } from "react-router-dom";
import Header from "./Header";
<<<<<<< HEAD
import Footer from "../pages/Footer";

export default function Layout({ headerSlot = <Header /> }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-espresso">
      {headerSlot}
=======
import Footer from "./Footer";



export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      
      <Header />
>>>>>>> 46537a6d386ce7f029bbf300da3636269d5569e8

      <main className="flex-1">
        <Outlet />
      </main>

<<<<<<< HEAD
      <Footer />
    </div>
  );
}
=======
            <Footer />
    </div>
  );
}
>>>>>>> 46537a6d386ce7f029bbf300da3636269d5569e8
