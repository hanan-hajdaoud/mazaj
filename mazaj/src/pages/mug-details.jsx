import { useCart } from "../hooks/useCart";
import { useEffect, useState } from "react";
import { fetchProductById } from "../api/mockApi";
import { Link, useParams } from "react-router-dom";

const DEFAULT_THUMBNAILS = [
  {
    src: "/img/solstic-thumbnail-1.jpg",
    alt: "Solstice Morning Mug Front View",
  },
  {
    src: "/img/solstic-thumbnail-2.jpg",
    alt: "Solstice Morning Mug Side Handle View",
  },
  {
    src: "/img/solstic-thumbnail-3.jpg",
    alt: "Solstice Morning Mug Stamped Base View ",
  },
  {
    src: "/img/solstic-thumbnail-4.jpg",
    alt: "Solstice Morning Mug Held in Hands View",
  },
];

const DEFAULT_GLAZE_OPTIONS = [
  {
    name: "Terracotta Speckle",
    swatchClass: "bg-[#A84A28]",
  },
  {
    name: "Burnt Sienna",
    swatchClass: "bg-[#8A3B1E]",
  },
  {
    name: "Creamy Oat",
    swatchClass: "bg-[#EFE4D8] border border-[#E2D6CA]",
  },
  {
    name: "Olive Sage ",
    swatchClass: "bg-[#5F6B4E]",
  },
  {
    name: "Espresso Matte",
    swatchClass: "bg-[#2B211D]",
  },
];

export default function MugDetails({ productId: propProductId }) {
  const params = useParams();
  const activeProductId =
    params.id ||
    params.productId ||
    params.slug ||
    propProductId ||
    "solstice-morning-mug";

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeThumbIndex, setActiveThumbIndex] = useState(0);
  const [selectedGlaze, setSelectedGlaze] = useState("");
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const { addToCart, totalCount } = useCart();

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("mazaj_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let active = true;
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchProductById(activeProductId);
        if (!active) return;
        setProduct(data);
        setActiveThumbIndex(0);
        setQty(1);
        const options = data.glazeOptions?.length
          ? data.glazeOptions
          : DEFAULT_GLAZE_OPTIONS;
        setSelectedGlaze(options[0]?.name || "");
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load product details");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadProduct();
    return () => {
      active = false;
    };
  }, [activeProductId]);

  useEffect(() => {
    try {
      localStorage.setItem("mazaj_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  if (loading) {
    return (
      <main className="max-w-6xl mx-auto px-6 py-10">
        <p className="text-sm text-[#6E6259] py-12 text-center">
          Loading product details...
        </p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="max-w-6xl mx-auto px-6 py-10">
        <p className="text-sm text-red-600 py-12 text-center">
          {error || "Product not found."}
        </p>
      </main>
    );
  }

  const thumbnails = DEFAULT_THUMBNAILS;

  const glazeOptions = product.glazeOptions?.length
    ? product.glazeOptions.map((opt, idx) => ({
        ...opt,
        swatchClass:
          opt.swatchClass ||
          opt.dotClass ||
          DEFAULT_GLAZE_OPTIONS[idx]?.swatchClass ||
          "bg-[#A84A28]",
      }))
    : DEFAULT_GLAZE_OPTIONS;

  const activeGlaze = selectedGlaze || glazeOptions[0]?.name || "";

  function handleSelectThumbnail(index) {
    setActiveThumbIndex(index);
  }

  function handleSelectGlaze(glazeName) {
    setSelectedGlaze(glazeName);
  }

  function handleDecreasaQty() {
    setQty((prev) => (prev > 1 ? prev - 1 : 1));
  }

  function handleIncreaseQty() {
    setQty((prev) => prev + 1);
  }

  function handleAddToCart() {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.glaze === activeGlaze
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.glaze === activeGlaze
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          glaze: activeGlaze,
          size: product.size,
          qty,
        },
      ];
    });

    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
    }, 1200);
  }

  const currentThumbnail = thumbnails[activeThumbIndex] || thumbnails[0];
  const activeImageSrc = currentThumbnail?.src || DEFAULT_THUMBNAILS[0].src;
  const activeImageAlt =
    currentThumbnail?.alt || `${product.name} - ${activeGlaze}`;
  const totalPrice = (product.price || 0) * qty;

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6 text-sm">
        <Link
          to="/mugs"
          className="inline-flex items-center gap-1.5 text-[#3b2314] hover:text-[#9c5a3c] transition-colors"
        >
          <span>←</span>
          <span>Back to Mugs</span>
        </Link>

        <Link
          to="/mug-accessories"
          className="inline-flex items-center gap-1.5 text-[#3b2314] hover:text-[#9c5a3c] transition-colors"
        >
          <span>Mug Accessories</span>
          <span>→</span>
        </Link>
      </div>
      <section className="spotlight-section bg-[#F6EFE9] border border-[#EDE3DA] rounded-3xl p-6 md:p-10">
        <p className="section-subtitle text-[11px] font-semibold tracking-wider text-[#9A4728] uppercase mb-6">
          02/FEATURED SPOTLIGHT ــــــSignature Studio Piece
        </p>
        <div className="spotlight-layout grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start ">
          <div className="spotlight-gallery">
            <div className="main-image-box relative rounded-2xl overflow-hidden bg-white mb-4 ">
              <span className="batch-badge absolute top-4 left-4 bg-white/95 text-[#2C221E] text-[11px] font-medium px-3 py-1 rounded-full border border-[#EAE0D6]">
                {product.badge || "Batch #42 . Signed by Maker"}
              </span>

              <img
                className="main-product-image w-full h-96 object-cover"
                src={activeImageSrc}
                alt={activeImageAlt}
                width="500"
              />
            </div>

            <div className="thumbnail-list grid grid-cols-4 gap-3">
              {thumbnails.map((thumb, index) => {
                const isSelected = index === activeThumbIndex;
                return (
                  <button
                    key={`${thumb.src}-${index}`}
                    type="button"
                    onClick={() => handleSelectThumbnail(index)}
                    className={`rounded-xl overflow-hidden focus:outline-none ${
                      isSelected
                        ? "ring-2 ring-offset-2 ring-offset-[#F6EFE9] ring-[#9A4728]"
                        : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    <img
                      className={`thumbnail-image w-full h-20 object-cover rounded-xl border cursor-pointer ${
                        isSelected
                          ? "border-2 border-[#9A4728]"
                          : "border-[#E6DCD3] hover:border-[#9A4728]"
                      }`}
                      src={thumb.src}
                      alt={thumb.alt}
                      width="500"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="spotlight-details flex flex-col justify-between">
            <div className="spotlight-title-row flex items-baseline justify-between gap-4 mb-3 ">
              <h1 className="font-serif-title text-3xl md:text-4xl fon-normal text-[#2C221E]">
                {product.name}
              </h1>
              <span className="spotlight-price text-xl font-medium text-[#9A4728]">
                {product.price + "₪"}
              </span>
            </div>

            <p className="spotlight-description text-xs md:text-sm leading-relaxed text-[#6E6259] mb-6">
              Our Flagship everyday vessel.Thrown with a generous belly
              <br /> to concentrate aroma and a tapered lip for effortless
              <br /> sipping.Fried to Cone 6 for lasting durability
            </p>

            <div className="glaze-selector mb-6">
              <div className="glaze-header flex items-center justify-between text-xs mb-3">
                <span className="glaze-lable font-semibold text-[#2C221E]">
                  Glaze
                </span>
                <span className="selected-glaze-name text-[#7A6F67]">
                  {activeGlaze}
                </span>
              </div>

              <div className="glaze-options flex items-center gap-3">
                {glazeOptions.map((option) => {
                  const isChosen = activeGlaze === option.name;
                  return (
                    <button
                      key={option.name}
                      type="button"
                      title={option.name}
                      aria-label={option.name}
                      onClick={() => handleSelectGlaze(option.name)}
                      className={`glaze-swatch w-7 h-7 rounded-full ${
                        option.swatchClass
                      } text-transparent overflow-hidden transition ${
                        isChosen
                          ? "ring-2 ring-offset-2 ring-offset-[#F6EFE9] ring-[#9A4728]"
                          : "hover:scale-105"
                      }`}
                    >
                      {option.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="specs-card bg-white border border-[#EDE3DA] rounded-2xl p-5 mb-6 grid grid-cols-2 gap-x-6 gap-y-4">
              <div className="spec-item">
                <span className="spec-label block text-[10px] font-semibold tracking-wider text-[#9E9289] uppercase mb-1">
                  CAPACITY
                </span>
                <p className="spec-value text-xs font-medium text-[#2C221E]">
                  12 fl oz(355ml)
                </p>
              </div>

              <div className="spec-item">
                <span className="space-label block text-[10px] font-semibold tracking-wider text-[#9E9289] uppercase mb-1 ">
                  DIMENSIONS
                </span>
                <p className="spec-value text-xs font-medium text-[#2C221E]">
                  3.75"H x 3.5" W
                </p>
              </div>

              <div className="spec-item">
                <span className="space-label block text-[10px] font-semibold tracking-wider text-[#9E9289] uppercase mb-1">
                  CLAY BODY
                </span>
                <p className="spec-value text-xs font-medium text-[#2C221E]">
                  Iron-Rich Stoneware
                </p>
              </div>

              <div className="spec-item">
                <span className="space-label block text-[10px] font-semibold tracking-wider text-[#9E9289] uppercase mb-1">
                  CARE
                </span>
                <p className="spec-value text-xs font-medium text-[#2C221E]">
                  Dishwasher &amp; Microwave Safe
                </p>
              </div>
            </div>

            <div className="purchase-bar flex items-center gap-3">
              <div className="quantity-box bg-white border border-[#E6DCD3] rounded-xl px-3 py-2.5 flex items-center gap-4 text-xs font-medium text-[#2C221E] ">
                <button
                  className="qty-btn text-[#7A6F67] hover:text-[#2C221E]"
                  type="button"
                  onClick={handleDecreasaQty}
                >
                  -
                </button>
                <span className="qty-value">{qty}</span>
                <button
                  className="qty-btn text-[#7A6F67] hover:text-[#2C221E]"
                  type="button"
                  onClick={handleIncreaseQty}
                >
                  +
                </button>
              </div>

              <button
                className="add-to-cart-btn flex-1 bg-[#9A4728] text-white text-xs font-medium py-3 px-6 rounded-xl flex items-center justify-center gap-2 hover:bg-[#7E381E]"
                type="button"
                onClick={() => {
                  handleAddToCart();
                  addToCart({ ...product, glaze: activeGlaze }, qty || 1);
                }}
              >
                {addedFeedback
                  ? `Added (${qty}) ✓`
                  : `Add to Cart -  ₪${totalPrice}`}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}