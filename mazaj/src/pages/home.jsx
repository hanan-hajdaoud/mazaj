import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../hooks/useCart";

function resolveImg(src, fallback = "/img/about.png") {
  if (!src) return encodeURI(fallback);

  if (src.startsWith("http") || src.startsWith("data:")) {
    return src;
  }

  const normalized = src.startsWith("/") ? src : `/${src}`;

  return encodeURI(normalized);
}

export default function Home({
  goToPage,
  category: parentCategory,
  setCategory: parentSetCategory,
  search: parentSearch,
  setSearch: parentSetSearch,
}) {
  const [localCategory, setLocalCategory] = useState("All");
  const [localSearch, setLocalSearch] = useState("");

  const hasParentCategory =
    typeof parentSetCategory === "function" &&
    typeof parentCategory === "string";

  const hasParentSearch =
    typeof parentSetSearch === "function" &&
    typeof parentSearch === "string";

  const category = hasParentCategory
    ? parentCategory
    : localCategory;

  const setCategory = hasParentCategory
    ? parentSetCategory
    : setLocalCategory;

  const search = hasParentSearch
    ? parentSearch
    : localSearch;

  const setSearch = hasParentSearch
    ? parentSetSearch
    : setLocalSearch;

  const { user, login, logout } = useAuth();

  const {
    totalCount,
    subtotal,
    addToCart,
    clearCart,
  } = useCart();

  const [cartMessage, setCartMessage] = useState(null);
  const [reviewIndex, setReviewIndex] = useState(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!cartMessage) return;

    const timer = setTimeout(() => {
      setCartMessage(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [cartMessage]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (!cleanName || !cleanEmail) return;

    const result = login({
      name: cleanName,
      email: cleanEmail,
    });

    if (!result.ok) return;

    setSubmitted(true);
    setName("");
    setEmail("");
  };

  const reviews = [
    {
      name: "Sara M.",
      comment: "Beautiful mugs! They make my mornings more special.",
    },
    {
      name: "Lina A.",
      comment: "The vanilla candle smells amazing. I absolutely love it!",
    },
    {
      name: "Noor K.",
      comment: "The gift box was beautifully packaged.",
    },
    {
      name: "Maya R.",
      comment: "Lovely designs and beautiful colors.",
    },
    {
      name: "Dana S.",
      comment: "My favorite place for cozy gifts.",
    },
  ];

  function nextReview() {
    setReviewIndex((prev) =>
      prev === reviews.length - 1 ? 0 : prev + 1
    );
  }

  function previousReview() {
    setReviewIndex((prev) =>
      prev === 0 ? reviews.length - 1 : prev - 1
    );
  }

  function showReviews() {
    const result = [];

    for (let i = 0; i < 3; i++) {
      let index = reviewIndex + i;

      if (index >= reviews.length) {
        index = index - reviews.length;
      }

      result.push(
        <div
          key={index}
          className="bg-white p-5 sm:p-6 rounded-lg shadow-sm min-w-0"
        >
          <p className="text-[#A33E19] mb-3">★★★★★</p>

          <p className="text-sm leading-relaxed mb-5">
            {reviews[index].comment}
          </p>

          <h3 className="font-bold">
            {reviews[index].name}
          </h3>
        </div>
      );
    }

    return result;
  }

  const products = [
    {
      id: "home-classic-mug",
      name: "Classic Mug",
      price: 50,
      category: "Mugs",
      image: "/img/mug1.png",
      fallback: "/img/about.png",
      description: "A simple ceramic mug for your daily coffee.",
    },
    {
      id: "home-cozy-mug",
      name: "Cozy Mug",
      price: 65,
      category: "Mugs",
      image: "/img/mug2.png",
      fallback: "/img/about.png",
      description: "A warm and comfortable design for tea lovers.",
    },
    {
      id: "home-vanilla-candle",
      name: "Vanilla Candle",
      price: 60,
      category: "Candles",
      image: "/img/candle.png",
      fallback: "/img/candles.png",
      description: "A soft vanilla scent for relaxing evenings.",
    },
    {
      id: "home-cozy-gift-box",
      name: "Cozy Gift Box",
      price: 115,
      category: "Gifts",
      image: "/img/gift1.png",
      fallback: "/img/about.png",
      description: "A lovely mug and candle in one special box.",
    },
  ];

  function handleAddToCart(product) {
    const productImg = resolveImg(
      product.image,
      product.fallback
    );

    addToCart(
      {
        ...product,
        image: productImg,
        imgSrc: productImg,
        price: Number(product.price),
        glaze: product.glaze || "Standard",
        size: product.size || "Standard",
      },
      1
    );

    setCartMessage({
      text: product.name + " added to cart!",
    });
  }

  function handleClearCart() {
    clearCart();

    setCartMessage({
      text: "Your cart has been cleared.",
    });
  }

  function showProducts() {
    const result = [];

    for (let i = 0; i < products.length; i++) {
      const product = products[i];

      const matchName = (product.name || "")
        .toLowerCase()
        .includes((search || "").toLowerCase());

      const matchCategory =
        category === "All" ||
        product.category === category;

      if (matchName && matchCategory) {
        result.push(
          <div
            key={product.id}
            className="bg-[#FAF4F0] p-4 rounded-xl shadow-md hover:shadow-lg transition flex flex-col min-w-0"
          >
            <img
              src={resolveImg(
                product.image,
                product.fallback
              )}
              alt={product.name}
              onError={(e) => {
                if (
                  e.currentTarget.dataset.fallbackApplied
                ) {
                  e.currentTarget.style.display = "none";
                  return;
                }

                e.currentTarget.dataset.fallbackApplied = "1";

                e.currentTarget.src = resolveImg(
                  product.fallback
                );
              }}
              className="w-full h-56 sm:h-64 object-cover rounded-lg"
            />

            <h3 className="text-lg sm:text-xl font-serif font-bold mt-4">
              {product.name}
            </h3>

            <p className="text-sm sm:text-base min-h-12 mt-1">
              {product.description}
            </p>

            <p className="text-[#A33E19] font-bold text-lg mt-2">
              ₪{product.price}
            </p>

            <button
              type="button"
              onClick={() => handleAddToCart(product)}
              className="bg-[#A33E19] text-white w-full py-2.5 sm:py-3 rounded-lg mt-4 hover:bg-[#803015] cursor-pointer"
            >
              Add to Cart
            </button>
          </div>
        );
      }
    }

    if (result.length === 0) {
      return (
        <p className="col-span-full py-10">
          No products found.
        </p>
      );
    }

    return result;
  }

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">

      {cartMessage && (
        <div
          role="status"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 bg-[#3D251B] text-white px-6 py-4 rounded-xl shadow-lg text-center"
        >
          ✓ {cartMessage.text}
        </div>
      )}

      <section
        style={{
          backgroundImage: `url("${resolveImg("/img/about.png")}")`,
        }}
        className="bg-cover bg-center bg-[#6E5D55] rounded-xl overflow-hidden"
      >
        <div className="bg-black/45 text-white px-5 sm:px-10 md:px-16 py-12 sm:py-16 md:py-24">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4 leading-tight">
            A Little Warmth in Every Sip.
          </h2>

          <p className="text-sm sm:text-base max-w-xl">
            Start your morning with your favorite mug and end your day with a
            cozy candle.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6">

            <a
              href="#products"
              onClick={() => setCategory("All")}
              className="bg-[#A33E19] text-white text-center px-6 py-3 rounded hover:bg-[#803015]"
            >
              Shop Now
            </a>

            <a
              href="#products"
              onClick={() => setCategory("Gifts")}
              className="bg-white text-[#3D251B] text-center px-6 py-3 rounded hover:bg-stone-200"
            >
              Explore Gifts
            </a>

          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 px-2 sm:px-6 md:px-16 text-center">

        <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-2">
          Shop by Category
        </h2>

        <p className="text-sm sm:text-base">
          Find something that matches your mood.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

          <div className="category min-w-0">

            <img
              src={resolveImg(
                "/img/mug1.png",
                "/img/about.png"
              )}
              alt="Mugs"
              className="w-full h-60 sm:h-72 object-cover rounded-lg"
            />

            <h3 className="text-xl sm:text-2xl font-serif font-bold mt-4">
              Mugs
            </h3>

            <a
              href="#products"
              onClick={() => setCategory("Mugs")}
              className="inline-block bg-[#A33E19] text-white px-5 py-2 rounded mt-3 hover:bg-[#803015]"
            >
              View Collection
            </a>

          </div>

          <div className="category min-w-0">

            <img
              src={resolveImg(
                "/img/candles.png",
                "/img/candle.png"
              )}
              alt="Candles"
              className="w-full h-60 sm:h-72 object-cover rounded-lg"
            />

            <h3 className="text-xl sm:text-2xl font-serif font-bold mt-4">
              Candles
            </h3>

            <a
              href="#products"
              onClick={() => setCategory("Candles")}
              className="inline-block bg-[#A33E19] text-white px-5 py-2 rounded mt-3 hover:bg-[#803015]"
            >
              View Collection
            </a>

          </div>

          <div className="category min-w-0">

            <img
              src={resolveImg(
                "/img/gift1.png",
                "/img/about.png"
              )}
              alt="Gift Boxes"
              className="w-full h-60 sm:h-72 object-cover rounded-lg"
            />

            <h3 className="text-xl sm:text-2xl font-serif font-bold mt-4">
              Gift Boxes
            </h3>

            <a
              href="#products"
              onClick={() => setCategory("Gifts")}
              className="inline-block bg-[#A33E19] text-white px-5 py-2 rounded mt-3 hover:bg-[#803015]"
            >
              View Collection
            </a>

          </div>

        </div>
      </section>

      <section
        id="products"
        className="bg-white py-10 sm:py-12 px-4 sm:px-8 md:px-16 text-center rounded-xl"
      >

        <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-2">
          Our Best Sellers
        </h2>

        <p className="text-sm sm:text-base min-h-10 sm:min-h-12">
          Discover our most loved products.
        </p>

        <div
          id="cart"
          className="bg-[#F7E4D9] p-4 rounded-lg flex flex-col sm:flex-row justify-between items-center gap-3"
        >

          <p className="font-bold">
            Cart: {totalCount} items
          </p>

          <p className="font-bold text-[#A33E19]">
            Total: ₪{subtotal}
          </p>

          <button
            type="button"
            onClick={handleClearCart}
            className="w-full sm:w-auto bg-[#3D251B] text-white px-4 py-2 rounded cursor-pointer"
          >
            Clear Cart
          </button>

        </div>

        <div className="mt-6">

          <input
            type="text"
            placeholder="Search for a product..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            className="border border-stone-300 rounded-lg px-4 py-2.5 sm:py-3 w-full md:w-1/2"
          />

        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-5">

          <button
            type="button"
            onClick={() => setCategory("All")}
            className="bg-[#A33E19] text-white px-4 sm:px-5 py-2 text-sm sm:text-base rounded cursor-pointer"
          >
            All
          </button>

          <button
            type="button"
            onClick={() => setCategory("Mugs")}
            className="bg-[#A33E19] text-white px-4 sm:px-5 py-2 text-sm sm:text-base rounded cursor-pointer"
          >
            Mugs
          </button>

          <button
            type="button"
            onClick={() => setCategory("Candles")}
            className="bg-[#A33E19] text-white px-4 sm:px-5 py-2 text-sm sm:text-base rounded cursor-pointer"
          >
            Candles
          </button>

          <button
            type="button"
            onClick={() => setCategory("Gifts")}
            className="bg-[#A33E19] text-white px-4 sm:px-5 py-2 text-sm sm:text-base rounded cursor-pointer"
          >
            Gifts
          </button>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {showProducts()}
        </div>

      </section>

      <section className="bg-[#F7E4D9] py-10 sm:py-16 px-5 sm:px-10 md:px-16 rounded-xl mt-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

          <img
            src={resolveImg("/img/about.png")}
            alt="Our Story"
            className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-xl"
          />

          <div className="min-w-0">

            <p className="text-[#A33E19] font-bold mb-3 text-sm">
              OUR STORY
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-4">
              Made for your Mood
            </h2>

            <p className="text-base sm:text-lg leading-relaxed">
              MAZAJ brings warmth and beauty to your everyday moments. Our mugs
              and candles make every moment feel special.
            </p>

            <button
              type="button"
              onClick={() => goToPage("about")}
              className="w-full sm:w-auto inline-block bg-[#A33E19] text-white px-6 py-3 rounded-lg mt-6 cursor-pointer"
            >
              Discover Our Story
            </button>

          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16 px-2 sm:px-6 md:px-8">

        <p className="text-xs sm:text-sm text-[#A33E19] mb-2">
          CUSTOMER REVIEWS
        </p>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

          <h2 className="text-2xl sm:text-3xl font-serif font-bold">
            Loved in Homes Everywhere
          </h2>

          <div className="flex gap-3 shrink-0">

            <button
              type="button"
              onClick={previousReview}
              aria-label="Previous review"
              className="bg-[#F7E4D9] w-10 h-10 rounded-full cursor-pointer hover:bg-[#EBCDBB]"
            >
              ←
            </button>

            <button
              type="button"
              onClick={nextReview}
              aria-label="Next review"
              className="bg-[#F7E4D9] w-10 h-10 rounded-full cursor-pointer hover:bg-[#EBCDBB]"
            >
              →
            </button>

          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {showReviews()}
        </div>

      </section>

      <section className="bg-[#FAF4F0] py-10 sm:py-14 px-4 sm:px-6 border-t border-[#E6DCD2] mt-10 rounded-xl">

        <div className="max-w-xl mx-auto bg-white p-5 sm:p-8 rounded-xl shadow-sm border border-[#EDE4DA]">

          <h2 className="text-xl sm:text-2xl font-bold text-[#3D251B] text-center mb-2">
            Leave Your Details
          </h2>

          <p className="text-xs sm:text-sm text-[#3D251B]/75 text-center mb-6">
            Add your name and email and click submit.
          </p>

          {user && (
            <div className="mb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 bg-[#FAF4F0] border border-[#E6DCD2] px-4 py-2.5 rounded-lg text-xs text-[#3D251B]">

              <span className="break-all">
                Signed in as <strong>{user.name}</strong> ({user.email})
              </span>

              <button
                type="button"
                onClick={() => {
                  logout();
                  setSubmitted(false);
                }}
                className="underline font-medium text-[#A33E19] hover:text-[#803015] cursor-pointer shrink-0"
              >
                Sign out
              </button>

            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            <div>

              <label
                htmlFor="home-details-name"
                className="block text-sm font-medium text-[#3D251B] mb-1"
              >
                Name
              </label>

              <input
                id="home-details-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);

                  if (submitted) {
                    setSubmitted(false);
                  }
                }}
                placeholder="Your name"
                className="w-full px-4 py-2.5 rounded-lg border border-[#D8CFC4] bg-[#FAF4F0]/50 text-[#3D251B] focus:outline-none focus:border-[#A33E19]"
              />

            </div>

            <div>

              <label
                htmlFor="home-details-email"
                className="block text-sm font-medium text-[#3D251B] mb-1"
              >
                Email
              </label>

              <input
                id="home-details-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);

                  if (submitted) {
                    setSubmitted(false);
                  }
                }}
                placeholder="Your email"
                className="w-full px-4 py-2.5 rounded-lg border border-[#D8CFC4] bg-[#FAF4F0]/50 text-[#3D251B] focus:outline-none focus:border-[#A33E19]"
              />

            </div>

            <button
              type="submit"
              className="w-full bg-[#A33E19] hover:bg-[#803015] text-white font-medium py-3 rounded-lg transition cursor-pointer"
            >
              Submit
            </button>

            {submitted && (
              <p className="text-center text-sm font-medium text-[#3D251B] bg-[#F7E4D9] py-2.5 rounded-lg">
                Submitted successfully!
              </p>
            )}

          </form>

        </div>
      </section>
    </main>
  );
}