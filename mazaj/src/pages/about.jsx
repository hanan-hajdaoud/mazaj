import { useState } from 'react';

export default function About() {

  const [showMore, setShowMore] = useState(false);

  function readMore() {
    if (showMore === false) {
      setShowMore(true);
    } else {
      setShowMore(false);
    }
  }

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">

      <section className="bg-[#F7E4D9] py-10 sm:py-16 px-4 sm:px-6 text-center rounded-xl">

        <p className="text-xs sm:text-sm text-[#A33E19] font-bold mb-3">
          GET TO KNOW US
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4">
          Our Story
        </h1>

        <p className="text-base sm:text-lg text-stone-600 max-w-xl mx-auto">
          Little things that make life more beautiful.
        </p>

      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center px-2 sm:px-6 md:px-12 lg:px-16 py-10 sm:py-16">

        <img src="images/about.png" alt="Our Story"
          className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-xl" />

        <div className="min-w-0">

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-4">
            Welcome to MAZAJ
          </h2>

          <p className="text-base sm:text-lg leading-relaxed mb-4">
            MAZAJ was created to bring warmth, comfort,
            and beauty into your everyday life.
          </p>

          <p className="text-base sm:text-lg leading-relaxed">
            From beautiful mugs to cozy candles and special
            gifts, we believe that little things can create
            happy moments.
          </p>

          {showMore && (
            <p className="text-base sm:text-lg leading-relaxed mt-4">
              Our goal is to make every morning brighter
              and every evening more relaxing. At MAZAJ,
              we believe that happiness begins with the
              little details.
            </p>
          )}

          <button
            type="button"
            onClick={readMore}
            className="w-full sm:w-auto bg-[#A33E19] text-white px-6 py-3 rounded-lg mt-6 hover:bg-[#803015] cursor-pointer">

            {showMore ? "Read Less" : "Read More"}

          </button>

        </div>

      </section>

      <section className="bg-[#F7E4D9] py-10 sm:py-16 px-4 sm:px-8 text-center rounded-xl">

        <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-6 sm:mb-10">
          Why Choose MAZAJ?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md min-w-0">
            <span className="text-3xl sm:text-4xl">☕</span>

            <h3 className="text-lg sm:text-xl font-bold my-3 sm:my-4">
              Beautiful Designs
            </h3>

            <p className="text-sm sm:text-base">Unique mugs for your everyday moments.</p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md min-w-0">
            <span className="text-3xl sm:text-4xl">🕯️</span>

            <h3 className="text-lg sm:text-xl font-bold my-3 sm:my-4">
              Cozy Moments
            </h3>

            <p className="text-sm sm:text-base">Warm candles for a relaxing atmosphere.</p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md min-w-0">
            <span className="text-3xl sm:text-4xl">🎁</span>

            <h3 className="text-lg sm:text-xl font-bold my-3 sm:my-4">
              Special Gifts
            </h3>

            <p className="text-sm sm:text-base">Thoughtful gifts for the people you love.</p>
          </div>

        </div>

      </section>

    </main>
  );
}