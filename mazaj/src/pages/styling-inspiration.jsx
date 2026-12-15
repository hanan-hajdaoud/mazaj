const LOOKS = [
  {
    id: "look-01",
    tag: "LOOK 01 · CANDLELIT HARVEST",
    title: "Warm Linen & Beeswax Tapers",
    imgSrc: "img/warm-linen.jpg",
    alt: "Warm Linen & Beeswax Tapers",
  },
  {
    id: "look-02",
    tag: "LOOK 02 · DRIED BOTANICALS",
    title: "Ochre Bowls & Brushed Brass",
    imgSrc: "img/Ochre-Bowls.jpg",
    alt: "Ochre Bowls & Brushed Brass",
  },
  {
    id: "look-03",
    tag: "LOOK 03 · SHARED GRAZING",
    title: "Organic Platter & Seasonal Figs",
    imgSrc: "img/Organic-Platter.jpg",
    alt: "Organic Platter & Seasonal Figs",
  },
];

export default function StylingInspiration() {
  const mainLook = LOOKS[0];
  const sideLooks = LOOKS.slice(1);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-10 lg:py-12 overflow-x-hidden">
      <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div className="min-w-0">
            <span className="block text-[10px] font-bold tracking-widest text-[#9E3F1E] mb-2 uppercase">
              Editorial Lookbook
            </span>
            <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2C1E16]">
              Table Styling Inspiration
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#6E6259] max-w-sm leading-relaxed min-w-0">
            Layering raw linen, dried botanicals, and beeswax candlelight with
            our autumn stoneware glazes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          <article className="relative lg:col-span-7 h-64 sm:h-[340px] lg:h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden group min-w-0">
            <img
              src={mainLook.imgSrc}
              alt={mainLook.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col gap-1">
              <p className="text-[10px] font-bold tracking-widest text-[#E5D7C6] uppercase">
                {mainLook.tag}
              </p>
              <h3 className="font-['Playfair_Display'] text-lg sm:text-xl lg:text-2xl font-bold text-white">
                {mainLook.title}
              </h3>
            </div>
          </article>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6 min-w-0">
            {sideLooks.map(function (look) {
              return (
                <article
                  key={look.id}
                  className="relative h-52 sm:h-[218px] rounded-2xl sm:rounded-3xl overflow-hidden group min-w-0"
                >
                  <img
                    src={look.imgSrc}
                    alt={look.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5 flex flex-col gap-0.5">
                    <p className="text-[10px] font-bold tracking-widest text-[#E5D7C6] uppercase">
                      {look.tag}
                    </p>
                    <h3 className="font-['Playfair_Display'] text-base sm:text-lg font-bold text-white">
                      {look.title}
                    </h3>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}