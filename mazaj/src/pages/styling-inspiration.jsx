export default function StylingInspiration() {
  return (
    <main className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
    <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
        <span className="block text-[10px] font-bold tracking-widest text-[#9E3F1E] mb-2 uppercase">Editorial Lookbook</span>
        <h2 className="font-['Playfair_Display'] text-3xl lg:text-4xl font-bold text-[#2C1E16]">Table Styling Inspiration</h2>
            </div>
        <p className="text-xs lg:text-sm text-[#6E6259] max-w-sm leading-relaxed">Layering raw linen, dried botanicals, and beeswax candlelight
             with our autumn stoneware glazes.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
           <article className="relative lg:col-span-7 h-[340px] lg:h-[460px] rounded-3xl overflow-hidden group">
            <img src="img/warm-linen.jpg" alt="Warm Linen & Beeswax Tapers"
             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"></div>
            <p className="absolute bottom-12 left-6 text-[10px] font-bold tracking-widest text-[#E5D7C6] uppercase">LOOK 01.CANDLELIT HARVEST</p>
            <h3 className="absolute bottom-5 left-6 font-['Playfair_Display'] text-xl lg:text-2xl font-bold text-white">Warm Linen & Beeswax Tapers</h3>
           </article>
           <div className="lg:col-span-5 flex flex-col gap-6">
           <article className="relative h-[218px] rounded-3xl overflow-hidden group">
            <img src="img/Ochre-Bowls.jpg" alt="Ochre Bowls"
             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"></div>
            <p className="absolute bottom-10 left-5 text-[10px] font-bold tracking-widest text-[#E5D7C6] uppercase">LOOK 02.DRIED BOTANICALS</p>
            <h3 className="absolute bottom-4 left-5 font-['Playfair_Display'] text-lg font-bold text-white">Ochre Bowls & Brushed Brass</h3>
           </article>
           <article className="relative h-[218px] rounded-3xl overflow-hidden group">
            <img src="img/Organic-Platter.jpg" alt="Organic Platter"
             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"></div>
            <p className="absolute bottom-10 left-5 text-[10px] font-bold tracking-widest text-[#E5D7C6] uppercase">LOOK 03.SHARED GRAZING</p>
            <h3 className="absolute bottom-4 left-5 font-['Playfair_Display'] text-lg font-bold text-white">Organic Platter & Seasonal Figs</h3>
           </article>
           </div>
        </div>
    </section>
 </main>
  );
}