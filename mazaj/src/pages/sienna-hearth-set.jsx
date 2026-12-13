import { useState } from "react";

const SET_PRICE = 320;

export default function SiennaHearthSet() {
  const [qty, setQty] = useState(1);
  const [statusMsg, setStatusMsg] = useState("");

  function decreaseQty() {
    if (qty > 1) {
      setQty(qty - 1);
      setStatusMsg("");
    }
  }

  function increaseQty() {
    setQty(qty + 1);
    setStatusMsg("");
  }

  function changeQty(event) {
    const newValue = Number(event.target.value);
    if (newValue >= 1) {
      setQty(newValue);
    } else {
      setQty(1);
    }
    setStatusMsg("");
  }

  function addToCart(event) {
    event.preventDefault();
    const totalPrice = SET_PRICE * qty;
    setStatusMsg("Added " + qty + " set(s) to your cart - Total: " + totalPrice + " ₪");
  }

  return (
    <main className="max-w-6xl mx-auto my-10 bg-[#FBF6F0] border border-[#E5D7C6] rounded-3xl overflow-hidden flex flex-col lg:flex-row">
      <section className="relative w-full lg:w-1/2 min-h-[380px] lg:min-h-[520px] group overflow-hidden">
        <img
          src="img/dinnerware-set.jpg"
          alt="Dinnerware set"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <p className="absolute bottom-4 left-4 bg-white text-[#2C241E] text-xs font-medium p-3 rounded-full">
          Modern Taupe Stoneware Set
        </p>
      </section>

      <section className="w-full lg:w-1/2 p-6 sm:p-10 flex flex-col justify-between gap-6 text-[#2C241E]">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs tracking-wider text-[#7A6A58]">
            <p>12-PIECE DINNERWARE SET</p>
            <p className="font-medium">● In Stock • Ready to Ship</p>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="text-2xl sm:text-3xl font-semibold">
              Modern Taupe Stoneware Dinnerware Set
            </p>
            <p className="text-xl font-semibold text-[#C85A32]">{SET_PRICE * qty} ₪</p>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#5C4F42]">
            Smooth, minimalist dinner plates and bowls in a warm taupe finish, styled on a natural wood surface with soft light. Clean lines and a glossy neutral glaze give the table a calm, modern look that pairs effortlessly with warm and cozy lighting
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <section className="bg-white/70 border border-[#E5D7C6] rounded-2xl p-4">
              <h3 className="text-xs font-semibold tracking-wider text-[#7A6A58] mb-1">
                Dimensions
              </h3>
              <p className="text-sm text-[#3E332A]">
                Dinner Plates: 10.5" • Salad Plates: 8.2" • Bowls: 6.5"
              </p>
            </section>

            <section className="bg-white/70 border border-[#E5D7C6] rounded-2xl p-4">
              <h3 className="text-xs font-semibold tracking-wider text-[#7A6A58] mb-1">
                Care Instructions
              </h3>
              <p className="text-sm text-[#3E332A]">
                Dishwasher & microwave safe. Avoid sudden thermal shock from freezer to oven.
              </p>
            </section>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <form onSubmit={addToCart} className="flex flex-wrap items-center gap-4">
            <label htmlFor="quantity" className="sr-only">
              Quantity
            </label>

            <div className="flex items-center border border-[#E8D5B0] rounded-xl bg-white overflow-hidden">
              <button
                type="button"
                onClick={decreaseQty}
                className="p-3 text-[#2C241E] hover:bg-[#F3ECE2] transition"
              >
                -
              </button>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={qty}
                onChange={changeQty}
                min="1"
                className="w-12 text-center text-sm font-medium focus:outline-none"
              />
              <button
                type="button"
                onClick={increaseQty}
                className="p-3 text-[#2C241E] hover:bg-[#F3ECE2] transition"
              >
                +
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 min-w-[160px] bg-[#C85A3C] hover:bg-[#9E3F1E] transition text-white font-medium p-4 rounded-xl"
            >
              Add to Set
            </button>
          </form>

          {statusMsg && (
            <p className="text-xs sm:text-sm font-medium text-[#9E3F1E] bg-white/80 border border-[#E5D7C6] rounded-xl px-4 py-2.5">
              {statusMsg}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}