import { useState } from 'react';

export default function Mugs({
  goToPage,
  category,
  setCategory,
  search,
  setSearch
}) {

  const [cart, setCart] = useState([]);
  const [reviewIndex, setReviewIndex] = useState(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
  };

const reviews = [
  {
    name: "Sara M.",
    comment: "Beautiful mugs! They make my mornings more special."
  },
  {
    name: "Lina A.",
    comment: "The vanilla candle smells amazing. I absolutely love it!"
  },
  {
    name: "Noor K.",
    comment: "The gift box was beautifully packaged."
  },
  {
    name: "Maya R.",
    comment: "Lovely designs and beautiful colors."
  },
  {
    name: "Dana S.",
    comment: "My favorite place for cozy gifts."
  }
];

function nextReview() {
  if (reviewIndex === reviews.length - 1) {
    setReviewIndex(0);
  } else {
    setReviewIndex(reviewIndex + 1);
  }
}

function previousReview() {
  if (reviewIndex === 0) {
    setReviewIndex(reviews.length - 1);
  } else {
    setReviewIndex(reviewIndex - 1);
  }
}

function showReviews() {
  let result = [];

  for (let i = 0; i < 3; i++) {
    let index = reviewIndex + i;

    if (index >= reviews.length) {
      index = index - reviews.length;
    }

    result.push(
      <div key={index}
        className="bg-white p-6 rounded-lg shadow-sm">

        <p className="text-[#A33E19] mb-3">
          ★★★★★
        </p>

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
      name: "Classic Mug",
      price: 50,
      category: "Mugs",
      image: "images/mug1.png",
      description: "A simple ceramic mug for your daily coffee."
    },
    {
      name: "Cozy Mug",
      price: 65,
      category: "Mugs",
      image: "images/mug2.png",
      description: "A warm and comfortable design for tea lovers."
    },
    {
      name: "Vanilla Candle",
      price: 60,
      category: "Candles",
      image: "images/candle.png",
      description: "A soft vanilla scent for relaxing evenings."
    },
    {
      name: "Cozy Gift Box",
      price: 115,
      category: "Gifts",
      image: "images/gift1.png",
      description: "A lovely mug and candle in one special box."
    }
  ];

  function addToCart(name, price) {
    let newCart = [];

    for (let i = 0; i < cart.length; i++) {
      newCart.push(cart[i]);
    }

    newCart.push({ name: name, price: price });

    setCart(newCart);
    alert(name + " added to cart!");
  }

  function calculateTotal() {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
      total += cart[i].price;
    }

    return total;
  }

  function clearCart() {
    setCart([]);
  }

  function showProducts() {
    let result = [];

    for (let i = 0; i < products.length; i++) {

      let product = products[i];

      let matchName = (product.name || "").toLowerCase()
  .includes((search || "").toLowerCase());

      let matchCategory =
        category === "All" || product.category === category;

      if (matchName && matchCategory) {

        result.push(
          <div key={i}
            className="bg-[#FAF4F0] p-4 rounded-xl shadow-md hover:shadow-lg transition">

            <img src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover rounded-lg" />

            <h3 className="text-xl font-serif font-bold mt-4">
              {product.name}
            </h3>

            <p className="min-h-12">
              {product.description}
            </p>

            <p className="text-[#A33E19] font-bold text-lg mt-2">
             ₪{product.price}
            </p>

            <button
              type="button"
              onClick={() => addToCart(product.name, product.price)}
              className="bg-[#A33E19] text-white w-full py-3 rounded-lg mt-4 hover:bg-[#803015] cursor-pointer">
              Add to Cart
            </button>

          </div>
        );
      }
    }

    if (result.length === 0) {
      return <p className="col-span-full py-10">No products found.</p>;
    }

    return result;
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">

      <section className="bg-[url('images/hero.png')] bg-cover bg-center">

        <div className="bg-black/40 text-white px-16 py-24">

          <h2 className="text-5xl font-serif font-bold mb-4">
            A Little Warmth in Every Sip.
          </h2>

          <p>
            Start your morning with your favorite mug and end your day with a cozy candle.
          </p>

          <div className="flex gap-4 mt-6">

            <a href="#products"
              onClick={() => setCategory("All")}
              className="bg-[#A33E19] text-white px-6 py-3 rounded hover:bg-[#803015]">
              Shop Now
            </a>

            <a href="#products"
              onClick={() => setCategory("Gifts")}
              className="bg-white text-[#3D251B] px-6 py-3 rounded hover:bg-stone-200">
              Explore Gifts
            </a>

          </div>

        </div>

      </section>

      <section className="py-12 px-16 text-center">

        <h2 className="text-3xl font-serif font-bold mb-2">
          Shop by Category
        </h2>

        <p>Find something that matches your mood.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

          <div className="category">

            <img src="images/mugs.png" alt="Mugs"
              className="w-full h-72 object-cover rounded-lg" />

            <h3 className="text-2xl font-serif font-bold mt-4">
              Mugs
            </h3>

            <a href="#products"
              onClick={() => setCategory("Mugs")}
              className="inline-block bg-[#A33E19] text-white px-5 py-2 rounded mt-3 hover:bg-[#803015]">
              View Collection
            </a>

          </div>

          <div className="category">

            <img src="images/candles.png" alt="Candles"
              className="w-full h-72 object-cover rounded-lg" />

            <h3 className="text-2xl font-serif font-bold mt-4">
              Candles
            </h3>

            <a href="#products"
              onClick={() => setCategory("Candles")}
              className="inline-block bg-[#A33E19] text-white px-5 py-2 rounded mt-3 hover:bg-[#803015]">
              View Collection
            </a>

          </div>

          <div className="category">

            <img src="images/gifts.png" alt="Gift Boxes"
              className="w-full h-72 object-cover rounded-lg" />

            <h3 className="text-2xl font-serif font-bold mt-4">
              Gift Boxes
            </h3>

            <a href="#products"
              onClick={() => setCategory("Gifts")}
              className="inline-block bg-[#A33E19] text-white px-5 py-2 rounded mt-3 hover:bg-[#803015]">
              View Collection
            </a>

          </div>

        </div>

      </section>

      <section id="products" className="bg-white py-12 px-16 text-center">

        <h2 className="text-3xl font-serif font-bold mb-2">
          Our Best Sellers
        </h2>

        <p className="min-h-12">
          Discover our most loved products.
        </p>

        <div id="cart" className="bg-[#F7E4D9] p-4 rounded-lg flex justify-between items-center">

          <p className="font-bold">
            Cart: {cart.length} items
          </p>

          <p className="font-bold text-[#A33E19]">
            Total: ₪{calculateTotal()}
          </p>

          <button type="button"
            onClick={clearCart}
            className="bg-[#3D251B] text-white px-4 py-2 rounded cursor-pointer">
            Clear Cart
          </button>

        </div>

        <div className="mt-6">

          <input
            type="text"
            placeholder="Search for a product..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="border border-stone-300 rounded-lg px-4 py-3 w-full md:w-1/2"
          />

        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-5">

          <button type="button"
            onClick={() => setCategory("All")}
            className="bg-[#A33E19] text-white px-5 py-2 rounded cursor-pointer">
            All
          </button>

          <button type="button"
            onClick={() => setCategory("Mugs")}
            className="bg-[#A33E19] text-white px-5 py-2 rounded cursor-pointer">
            Mugs
          </button>

          <button type="button"
            onClick={() => setCategory("Candles")}
            className="bg-[#A33E19] text-white px-5 py-2 rounded cursor-pointer">
            Candles
          </button>

          <button type="button"
            onClick={() => setCategory("Gifts")}
            className="bg-[#A33E19] text-white px-5 py-2 rounded cursor-pointer">
            Gifts
          </button>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">

          {showProducts()}

        </div>

      </section>

      <section className="bg-[#F7E4D9] py-16 px-16">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <img src="images/about.png" alt="Our Story"
            className="w-full h-96 object-cover rounded-xl" />

          <div>

            <p className="text-[#A33E19] font-bold mb-3">
              OUR STORY
            </p>

            <h2 className="text-4xl font-serif font-bold mb-4">
              Made for your Mood
            </h2>

            <p className="text-lg leading-relaxed">
              MAZAJ brings warmth and beauty to your everyday moments.
              Our mugs and candles make every moment feel special.
            </p>

           <button
  onClick={() => goToPage("about")}
  className="inline-block bg-[#A33E19] text-white px-6 py-3 rounded-lg mt-6 cursor-pointer">
  Discover Our Story
</button>

          </div>

        </div>

      </section>

      <section className="py-16 px-8">

        <p className="text-sm text-[#A33E19] mb-2">
          CUSTOMER REVIEWS
        </p>

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-serif font-bold">
            Loved in Homes Everywhere
          </h2>

          <div className="flex gap-3">

            <button
              onClick={previousReview}
              aria-label="Previous review"
              className="bg-[#F7E4D9] w-10 h-10 rounded-full cursor-pointer hover:bg-[#EBCDBB]">
              ←
            </button>

            <button
              onClick={nextReview}
              aria-label="Next review"
              className="bg-[#F7E4D9] w-10 h-10 rounded-full cursor-pointer hover:bg-[#EBCDBB]">
              →
            </button>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {showReviews()}
        </div>

      </section>

      <section className="bg-[#FAF4F0] py-14 px-6 border-t border-[#E6DCD2] mt-10">
        <div className="max-w-xl mx-auto bg-white p-7 sm:p-8 rounded-xl shadow-sm border border-[#EDE4DA]">
          <h2 className="text-2xl font-bold text-[#3D251B] text-center mb-2">
            Leave Your Details
          </h2>
          <p className="text-sm text-[#3D251B]/75 text-center mb-6">
            Add your name and email and click submit.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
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
                  if (submitted) setSubmitted(false);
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
                  if (submitted) setSubmitted(false);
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