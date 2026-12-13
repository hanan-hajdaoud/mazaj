
import { useState, useEffect } from 'react';
import Home from './pages/index.jsx';
import About from './pages/about.jsx';
import Contact from './pages/contact.jsx';

function App() {

  const [navigation, setNavigation] = useState({
    page: "home",
    section: ""
  });

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const page = navigation.page;

  function goToPage(name) {
    setNavigation({ page: name, section: "" });
  }

  function goToShop(name) {
    setCategory(name);
    setSearch("");
    setNavigation({ page: "home", section: "products" });
  }

  function openSection(section) {
    setNavigation({ page: "home", section: section });
  }

  useEffect(function () {

    if (navigation.section === "search") {
      document.getElementById("products").scrollIntoView();
      document.querySelector("#products input").focus();
    }

    else if (navigation.section !== "") {
      const element = document.getElementById(navigation.section);

      if (element) {
        element.scrollIntoView();
      }
    }

    else {
      window.scrollTo(0, 0);
    }

  }, [navigation]);

  function subscribe(event) {
    event.preventDefault();
    alert("Thank you! This is a demo subscription.");
    event.target.reset();
  }

  return (
    <>

      {/* Header */}

      <header className="bg-[#FFFDF9] px-8 py-4 border-b border-stone-200">

        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-5">

          <button
            onClick={() => goToPage("home")}
            className="flex items-center gap-2 cursor-pointer">

            <span className="text-xl">☕</span>

            <h1 className="text-2xl font-serif font-bold">
              MAZAJ
            </h1>

          </button>

          <nav className="flex flex-wrap items-center gap-6 text-sm font-medium">

            <button onClick={() => goToPage("home")}
              className="hover:text-[#A33E19] cursor-pointer">
              Home
            </button>

            <button onClick={() => goToShop("Mugs")}
              className="hover:text-[#A33E19] cursor-pointer">
              Mugs
            </button>

            <button onClick={() => goToShop("Candles")}
              className="hover:text-[#A33E19] cursor-pointer">
              Scented Candles
            </button>

            <button onClick={() => goToShop("Gifts")}
              className="hover:text-[#A33E19] cursor-pointer">
              Gift Boxes
            </button>

            <button onClick={() => goToPage("about")}
              className="hover:text-[#A33E19] cursor-pointer">
              About Us
            </button>

            <button onClick={() => goToPage("contact")}
              className="hover:text-[#A33E19] cursor-pointer">
              Contact
            </button>

          </nav>

          <div className="flex items-center gap-5">

            <button
              onClick={() => openSection("search")}
              aria-label="Search"
              className="cursor-pointer hover:text-[#A33E19]">

              <svg width="21" height="21" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="1.7">
                <circle cx="10" cy="10" r="6" />
                <path d="M15 15 L21 21" />
              </svg>

            </button>

            <button
              onClick={() => openSection("cart")}
              aria-label="Shopping Cart"
              className="cursor-pointer hover:text-[#A33E19]">

              <svg width="23" height="23" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M5 7 H19 L21 22 H3 Z" />
                <path d="M9 9 V5 A3 3 0 0 1 15 5 V9" />
              </svg>

            </button>

          </div>

        </div>

      </header>

      {/* Pages */}

      <div hidden={page !== "home"}>

        <Home
          goToPage={goToPage}
          category={category}
          setCategory={setCategory}
          search={search}
          setSearch={setSearch}
        />

      </div>

      {page === "about" && <About />}

      {page === "contact" && <Contact />}


      {/* Footer */}

      <footer className="bg-[#FCECE3] text-[#3D251B] px-10 py-12">

        <div className="max-w-6xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

            <div>

              <h2 className="text-2xl font-serif font-bold mb-4">
                MAZAJ
              </h2>

              <p className="text-sm text-stone-600 leading-relaxed mb-4">
                Beautiful mugs, cozy candles and thoughtful gifts
                crafted to bring warmth to your everyday moments.
              </p>

              <form onSubmit={subscribe} className="flex gap-2">

                <input
                  type="email"
                  placeholder="Your email address..."
                  aria-label="Email address"
                  required
                  className="bg-white min-w-0 w-full px-3 py-2 rounded-md text-sm"
                />

                <button
                  type="submit"
                  className="bg-[#A33E19] text-white px-4 py-2 rounded-md text-sm hover:bg-[#803015] cursor-pointer">
                  Subscribe
                </button>

              </form>

            </div>

            <div>

              <h3 className="font-bold mb-4">
                Store
              </h3>

              <div className="flex flex-col items-start gap-2 text-sm text-stone-600">

                <button onClick={() => goToShop("Mugs")}
                  className="hover:text-[#A33E19] cursor-pointer">
                  Mugs
                </button>

                <button onClick={() => goToShop("Candles")}
                  className="hover:text-[#A33E19] cursor-pointer">
                  Scented Candles
                </button>

                <button onClick={() => goToShop("Gifts")}
                  className="hover:text-[#A33E19] cursor-pointer">
                  Gift Boxes
                </button>

              </div>

            </div>

            <div>

              <h3 className="font-bold mb-4">
                About & Care
              </h3>

              <div className="flex flex-col items-start gap-2 text-sm text-stone-600">

                <button onClick={() => goToPage("about")}
                  className="hover:text-[#A33E19] cursor-pointer">
                  Our Story
                </button>

                <button onClick={() => goToPage("contact")}
                  className="hover:text-[#A33E19] cursor-pointer">
                  Contact Us
                </button>

                <button onClick={() => goToPage("contact")}
                  className="hover:text-[#A33E19] cursor-pointer">
                  Shipping & Returns
                </button>

              </div>

            </div>

          </div>

          <div className="border-t border-[#E7D4C7] mt-12 pt-6 flex flex-wrap justify-between gap-4 text-xs text-stone-500">

            <p>© 2026 MAZAJ. All rights reserved.</p>

            <p>Made for your Mood.</p>

          </div>

        </div>

      </footer>

    </>
  );
}

export default App;
