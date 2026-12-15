import { useCart } from "../hooks/useCart";
import { useEffect, useState } from "react";
import { fetchProducts } from "../api/mockApi";
import { Link, useSearchParams } from "react-router-dom";

const SIZES = ["8oz", "12oz", "16oz"];

const GLAZES = [
  { name: "Terracotta Speckle", dotClass: "bg-[#A84A28]" },
  { name: "Burnt Sienna", dotClass: "bg-[#8A3B1E]" },
  { name: "Creamy Oat ", dotClass: "bg-[#EFE4D8]" },
  { name: "Olive Sage", dotClass: "bg-[#5F6B4E]" },
  { name: "Espresso Matte", dotClass: "bg-[#2B211D]" },
];

const HANDLE_STYLES = ["Classic Loop", "Thumb-Rest", "Handleless"];

function buildInitialCardGlazes(list) {
  const map = {};
  list.forEach((mug) => {
    if (mug.glazeOptions?.length) {
      map[mug.id] = mug.glazeOptions[0].name;
    }
  });
  return map;
}

export default function Mugs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = (searchParams.get("search") || "").trim().toLowerCase();

  const [mugsData, setMugsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedGlaze, setSelectedGlaze] = useState(null);
  const [selectedHandle, setSelectedHandle] = useState(null);
  const [cardGlazes, setCardGlazes] = useState({});
  const [addedMugId, setAddedMugId] = useState(null);

  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;
    const loadMugs = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchProducts("mugs");
        if (!active) return;
        setMugsData(data);
        setCardGlazes(buildInitialCardGlazes(data));
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load mugs");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadMugs();
    return () => {
      active = false;
    };
  }, []);

  function toggleSize(size) {
    setSelectedSize((prev) => (prev === size ? null : size));
  }

  function toggleGlaze(glaze) {
    setSelectedGlaze((prev) => (prev === glaze ? null : glaze));
  }

  function toggleHandle(handle) {
    setSelectedHandle((prev) => (prev === handle ? null : handle));
  }

  function handleResetFilters(e) {
    e.preventDefault();
    setSelectedSize(null);
    setSelectedGlaze(null);
    setSelectedHandle(null);
    if (searchParams.has("search")) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("search");
      setSearchParams(nextParams);
    }
  }

  function handleSelectCardGlaze(mugId, glazeName) {
    setCardGlazes((prev) => ({
      ...prev,
      [mugId]: glazeName,
    }));
  }

  function handleQuickAdd(mug, activeGlaze) {
    addToCart(
      {
        ...mug,
        image: mug.imgSrc,
        glaze: activeGlaze,
      },
      1,
    );

    setAddedMugId(mug.id);
    setTimeout(() => {
      setAddedMugId((current) => (current === mug.id ? null : current));
    }, 1200);
  }

  const filteredMugs = mugsData.filter((mug) => {
    const matchSize = !selectedSize || mug.size === selectedSize;
    const matchGlaze =
      !selectedGlaze ||
      mug.glazeOptions?.some((opt) => opt.name.trim() === selectedGlaze.trim());
    const matchHandle = !selectedHandle || mug.handleStyle === selectedHandle;

    const matchSearch =
      !searchQuery ||
      [
        mug.name,
        mug.description,
        mug.category,
        mug.handleStyle,
        mug.size,
        mug.tailText,
        ...(mug.glazeOptions?.map((opt) => opt.name) || []),
      ]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(searchQuery));

    return matchSize && matchGlaze && matchHandle && matchSearch;
  });

  const activeFilterClass =
    "bg-[#2C221E] border-[#2C221E] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1.5 cursor-pointer";
  const idleFilterClass =
    "bg-white border border-[#E6DCD3] text-[#2C221E] text-xs px-3 py-1 rounded-full flex items-center gap-1.5 hover:border-[#9A4728] cursor-pointer";

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      <section className="hero-section flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="hero-heading min-w-0">
          <p className="kicker text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#9A4728] uppercase mb-2 leading-relaxed">
            01/SMALL-BATCH DRINKWARE ــــــ Wheel-Thrown Stoneware
          </p>
          <h1 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-normal text-[#2C221E]">
            Mugs &amp; Drinkware
          </h1>
        </div>

        <div className="max-w-md text-xs sm:text-sm leading-relaxed text-[#6E6259] min-w-0">
          <p>
            Shaped on the wheel from iron-rich stoneware and finished in
            tactile, food-safe glazes. Designed to hold warmth in your palms
            through unhurried morning rituals.
          </p>
        </div>
      </section>

      <section className="filter-section bg-[#F6EFE9] border border-[#EDE3DA] rounded-2xl p-4 sm:p-5 mb-6 sm:mb-8">
        <div className="filter-top flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#EAE0D6]">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <h2 className="text-xs font-semibold text-[#2C221E]">
              ☷ Refine Collection
            </h2>
            <span className="pieces-count bg-white border border-[#E6DCD3] text-[#7A6F67] text-[10px] px-2 py-0.5 rounded-full">
              {filteredMugs.length}{" "}
              {filteredMugs.length === 1 ? "piece" : "pieces"}
            </span>
            {searchQuery && (
              <span className="bg-white border border-[#E6DCD3] text-[#2C221E] text-[10px] px-2.5 py-0.5 rounded-full break-all">
                Search: &quot;{searchParams.get("search")}&quot;
              </span>
            )}
          </div>
          <a
            href="#reset-filters"
            className="reset-link text-[11px] text-[#9A4728] hover:underline shrink-0"
            onClick={handleResetFilters}
          >
            ↻ Reset Filters
          </a>
        </div>

        <div className="filter-groups grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          <div className="filter-group min-w-0">
            <h3 className="text-[10px] font-semibold tracking-wider text-[#8B7F77] uppercase mb-2">
              SIZE
            </h3>
            <div className="flex flex-wrap gap-2">
              {SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleSize(size)}
                  className={
                    selectedSize === size ? activeFilterClass : idleFilterClass
                  }
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group min-w-0">
            <h3 className="text-[10px] font-semibold tracking-wider text-[#8B7F77] uppercase mb-2">
              GLAZE
            </h3>
            <div className="flex flex-wrap gap-2">
              {GLAZES.map((glaze) => (
                <button
                  key={glaze.name}
                  type="button"
                  onClick={() => toggleGlaze(glaze.name)}
                  className={
                    selectedGlaze === glaze.name
                      ? activeFilterClass
                      : idleFilterClass
                  }
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${glaze.dotClass}`}
                  ></span>
                  {glaze.name}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group min-w-0">
            <h3 className="text-[10px] font-semibold tracking-wider text-[#8B7F77] uppercase mb-2">
              HANDLE STYLE
            </h3>
            <div className="flex flex-wrap gap-2">
              {HANDLE_STYLES.map((handle) => (
                <button
                  key={handle}
                  type="button"
                  onClick={() => toggleHandle(handle)}
                  className={
                    selectedHandle === handle
                      ? activeFilterClass
                      : idleFilterClass
                  }
                >
                  {handle}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <p className="text-sm text-[#6E6259] py-8 text-center">
          Loading mugs...
        </p>
      ) : error ? (
        <p className="text-sm text-red-600 py-8 text-center">{error}</p>
      ) : filteredMugs.length === 0 ? (
        <p className="text-sm text-[#6E6259] py-8 text-center">
          NO mugs match the selected filters.
        </p>
      ) : (
        <section className="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredMugs.map((mug) => {
            const activeGlaze =
              cardGlazes?.[mug.id] || mug.glazeOptions?.[0]?.name;
            return (
              <article
                key={mug.id}
                className="product-card bg-white border border-[#EFE7DF] rounded-2xl p-3 flex flex-col justify-between min-w-0"
              >
                <div>
                  <div className="product-media relative rounded-xl overflow-hidden mb-3">
                    {mug.badge && (
                      <span className="product-badge absolute top-3 left-3 bg-[#4A4E3B] text-white text-[10px] font-medium px-2.5 py-0.5 rounded-full">
                        {mug.badge}
                      </span>
                    )}
                    <img
                      src={mug.imgSrc}
                      alt={mug.name}
                      className="w-full h-56 sm:h-64 object-cover"
                    />
                    <div className="glaze-dots absolute bottom-3 right-3 bg-white/90 px-2 py-1 rounded-full flex items-center gap-1.5">
                      {mug.glazeOptions?.map((option) => {
                        const isChosen = activeGlaze === option.name;
                        return (
                          <button
                            key={option.name}
                            type="button"
                            title={option.name}
                            aria-label={option.name}
                            onClick={() =>
                              handleSelectCardGlaze(mug.id, option.name)
                            }
                            className={`w-3 h-3 rounded-full ${option.dotClass} ${
                              isChosen
                                ? "ring-2 ring-offset-1 ring-[#2C221E]"
                                : "opacity-75 hover:opacity-100"
                            }`}
                          ></button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="product-header flex items-start justify-between gap-2 px-1">
                    <h3 className="font-serif-title text-base font-medium text-[#2C221E] min-w-0">
                      {mug.name}
                    </h3>
                    <span className="product-price text-sm font-semibold text-[#2C221E] shrink-0">
                      {mug.price + "₪"}
                    </span>
                  </div>
                  <p className="product-specs text-[11px] text-[#7A6F67] px-1 mt-0.5 mb-4">
                    {activeGlaze}
                    {mug.tailText}
                  </p>
                </div>

                <div className="product-footer flex items-center justify-between gap-2 pt-3 px-1 border-t">
                  <Link
                    to={`/mug-details/${mug.id}`}
                    className="text-xs font-medium text-[#9A4728] hover:underline"
                  >
                    Inspect Details
                  </Link>

                  <button
                    className="quick-add-btn bg-[#F5EDE4] text-xs font-medium px-3 py-1.5 rounded-md hover:bg-[#2C221E] hover:text-white cursor-pointer"
                    type="button"
                    onClick={() => handleQuickAdd(mug, activeGlaze)}
                  >
                    {addedMugId === mug.id ? "Added ✓" : "Quick Add"}
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}