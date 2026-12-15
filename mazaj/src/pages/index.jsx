import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { fetchProducts } from "../api/mockApi";

const WISHLIST_KEY = "mazaj_wishlist_items_v1";

const CATEGORIES = [
  "All Pieces",
  "Dinnerware Sets",
  "Pasta & Soup Bowls",
  "Serving Platters",
];

const SPECS = [
  { label: "FIRING TEMP", value: "1,240°C" },
  { label: "CLAY BODY", value: "Speckled Buff" },
  { label: "CARE", value: "Dishwasher Safe" },
];

export default function Index() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All Pieces");
  const [wishlistIds, setWishlistIds] = useState(function () {
    try {
      const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
      return saved.map((item) => String(item.id));
    } catch {
      return [];
    }
  });

  const searchQuery = (searchParams.get("search") || "").trim().toLowerCase();

  useEffect(function () {
    fetchProducts("plates").then(function (data) {
      setProducts(data || []);
    });
  }, []);

  function toggleWishlist(e, product) {
    e.stopPropagation();
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
    } catch {
      saved = [];
    }

    const exists = saved.some((item) => String(item.id) === String(product.id));
    const next = exists
      ? saved.filter((item) => String(item.id) !== String(product.id))
      : [
          ...saved,
          {
            id: product.id,
            category: "Plates & Tableware",
            name: product.name,
            subtitle: product.subCategory || "Artisanal Stoneware",
            price: product.price,
            image: product.imgSrc || product.image,
          },
        ];

    localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
    setWishlistIds(next.map((item) => String(item.id)));
  }

  const filteredProducts = products.filter(function (product) {
    const matchesCategory =
      selectedCategory === "All Pieces" ||
      product.subCategory === selectedCategory;

    if (!matchesCategory) return false;
    if (!searchQuery) return true;

    const name = String(product.name || "").toLowerCase();
    const description = String(product.description || "").toLowerCase();
    const subCategory = String(product.subCategory || "").toLowerCase();

    return (
      name.includes(searchQuery) ||
      description.includes(searchQuery) ||
      subCategory.includes(searchQuery)
    );
  });

  function handleInspectClick(e, product) {
    e.preventDefault();
    navigate("/sienna-hearth-set", { state: { product } });
  }

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      <section className="flex flex-col lg:flex-row justify-between items-start gap-6 sm:gap-8 mb-8 sm:mb-10">
        <div className="max-w-xl min-w-0">
          <div className="flex flex-wrap items-center gap-3 text-[10px] sm:text-[11px] font-bold tracking-wider mb-3 leading-relaxed">
            <span className="text-[#9E3F1E]">
              02 / AUTUMN KILN ــــــ WHEEL-THROWN STONEWARE
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <h1 className="font-['Playfair_Display'] text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C1E16]">
              Plates & Tableware
            </h1>
          </div>

          <p className="text-sm md:text-base text-[#5C4D43] leading-relaxed">
            Tactile stoneware fired at 1,240°C in small batches. Designed to
            anchor slow meals with organic rims, speckled iron-rich clay, and
            warm autumn glazes.
          </p>
        </div>

        <div className="w-full lg:w-auto bg-[#F5ECE1] border border-[#E5D7C6] rounded-2xl py-2 sm:py-4 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E5D7C6]">
          {SPECS.map(function (spec) {
            return (
              <div
                key={spec.label}
                className="px-4 sm:px-6 py-2.5 sm:py-0 min-w-0"
              >
                <p className="text-[10px] font-bold text-[#8C7A6B] mb-1">
                  {spec.label}
                </p>
                <p className="text-sm font-semibold text-[#2C1E16]">
                  {spec.value}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 sm:mb-10">
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {CATEGORIES.map(function (category) {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={function () {
                  setSelectedCategory(category);
                }}
                className={
                  "px-4 sm:px-5 py-2 rounded-full text-xs transition cursor-pointer " +
                  (isActive
                    ? "font-semibold bg-[#9E3F1E] text-white"
                    : "font-medium bg-[#F5ECE1] text-[#2C1E16] hover:bg-[#EBDCCB]")
                }
              >
                {category}
              </button>
            );
          })}
        </div>

        <span className="text-xs sm:text-[14px] font-semibold text-[#8C7A6B] shrink-0">
          {"Showing " + filteredProducts.length + " Artisanal Pieces"}
        </span>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(function (product) {
          const colorsList = product.colors || [];
          const isSaved = wishlistIds.includes(String(product.id));

          return (
            <article
              key={product.id}
              className="w-full bg-white border border-[#EDE2D5] rounded-2xl overflow-hidden flex flex-col justify-between min-w-0"
            >
              <div className="relative h-56 sm:h-60 bg-[#F3E9DD] group overflow-hidden">
                {product.badge && (
                  <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-white text-[#2C1E16] text-[10px] font-bold max-w-[calc(100%-5rem)] truncate">
                    {product.badge}
                  </span>
                )}

                <button
                  type="button"
                  onClick={function (e) {
                    toggleWishlist(e, product);
                  }}
                  title="Save to Wishlist"
                  className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-base text-[#9E3F1E] shadow-sm hover:scale-110 transition cursor-pointer"
                >
                  {isSaved ? "♥" : "♡"}
                </button>

                <img
                  src={product.imgSrc}
                  alt={product.alt || product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex items-baseline justify-between gap-2 px-4 sm:px-5 pt-4 sm:pt-5 mb-2">
                <h3 className="font-['Playfair_Display'] text-base sm:text-lg font-bold text-[#2C1E16] min-w-0">
                  {product.name}
                </h3>
                <span className="text-sm font-bold text-[#9E3F1E] shrink-0">
                  {product.price + "₪"}
                </span>
              </div>

              <p className="px-4 sm:px-5 pb-4 text-xs text-[#6E6259] leading-relaxed">
                {product.description}
              </p>

              <div className="mt-auto px-4 sm:px-5 py-3.5 sm:py-4 border-t border-[#F3E9DD] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {colorsList.map(function (color) {
                    return (
                      <span
                        key={color}
                        style={{ backgroundColor: color }}
                        className="w-3 h-3 rounded-full"
                      />
                    );
                  })}
                </div>

                <a
                  href="/sienna-hearth-set"
                  onClick={function (e) {
                    handleInspectClick(e, product);
                  }}
                  className="text-xs font-semibold text-[#2C1E16] hover:text-[#9E3F1E]"
                >
                  Inspect Piece
                </a>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}