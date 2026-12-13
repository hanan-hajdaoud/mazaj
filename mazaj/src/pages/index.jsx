import { useState } from "react";
const PRODUCTS =[
  {
    id:1,
    category:"Dinnerware Sets",
    badge:"12-Piece Set",
    title:"Sienna Hearth 12-Piece Set",
    price:"250₪",
    description:"Four dinner plates, four salad plates, and four deep cereal bowls finished in our signature iron-speckled terracotta glaze.",
    image:"img/sienna-hearth-set.jpg",
    alt:"Sienna-Hearth",
    colors:["#9E3F1E","#C88A55","#4A5344"],
    link:"inspect-1",
  },
  {
    id:2,
    category:"Pasta & Soup Bowls",
    badge:"SET OF 4",
    title:"Ochre Deep Pasta Bowls",
    price:"120₪",
    description:"Generously proportioned 28 oz bowls with curved walls that cradle broths, handmade pasta, and grain bowls.",
    image:"img/pasta-bowl.jpg",
    alt:"Pasta-Bowls",
    colors:["#D98245","#E8D8C8"],
    link:"inspect-2",
  },
  {
    id:3,
    category:"Serving Platters",
    badge:"Hand-Built",
    title:"Harvest Organic Platter",
    price:"70₪",
    description:"Slab-built oval platter with a gently undulating rim, ideal for roasted root vegetables and shared centerpieces.",
    image:"img/platter.jpg",
    alt:"Platter",
    colors:["#4A5344","#9E3F1E"],
    link:"inspect-3",
  },
  {
    id:4,
    category:"Dinnerware Sets",
    badge:"12-PIECE SET",
    title:"Raw Linen 12-Piece Set",
    price:"250₪",
    description:"Satin-matte cream glaze that lets the warm iron flecks of our buff stoneware shine through at every rim.",
    image:"img/raw-linen.jpg",
    alt:"Raw Linen",
    colors:["#E6DDD0","#9E5A38"],
    link:"inspect-4",
  },
  {
    id:5,
    category:"Pasta & Soup Bowls",
    badge:"SET OF 2",
    title:"Ember Broth & Noodle Bowls",
    price:"60₪",
    description:"High-walled stoneware bowls designed to retain heat for slow-simmered soups, ramen, and autumn stews.",
    image:"img/Broth&Noodle-Bowls.jpg",
    alt:"Broth&Noodle Bowls",
    colors:["#6E2C1B","#4A5344"],
    link:"inspect-5",
  },
  {
    id:6,
    category:"Serving Platters",
    badge:"CENTERPIECE",
    title:"Solstice Round Charger",
    price:"45₪",
    description:"A 14-inch wide serving platter with a subtle raised lip, equally suited for artisan cheeses or shared mains.",
    image:"img/Solstice-Round-Charger.jpg",
    alt:"Solstice Round Charger",
    colors:["#D98245","#E8D8C8"],
    link:"inspect-6",
  },
];

const CATEGORIES=[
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
  const [selectedCategory,setSelectedCategory]=useState("All Pieces");

  const filteredProducts=selectedCategory==="All Pieces"?
  PRODUCTS:PRODUCTS.filter((product)=>product.category===selectedCategory);
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <section className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-10">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold tracking-wider mb-3">
            <span className="text-[#9E3F1E]">02 / AUTUMN KILN</span>
            <span className="w-8 h-[1px] bg-[#D6C5B3]" />
            <span className="text-[#6E6259]">WHEEL-THROWN STONEWARE</span>
          </div>

          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#2C1E16] mb-4">
            Plates & Tableware
          </h1>

          <p className="text-sm md:text-base text-[#5C4D43] leading-relaxed">
            Tactile stoneware fired at 1,240°C in small batches. Designed to anchor slow meals with organic rims, speckled iron-rich clay, and warm autumn glazes.
          </p>
        </div>

        <div className="bg-[#F5ECE1] border border-[#E5D7C6] rounded-2xl py-4 flex items-center divide-x divide-[#E5D7C6]">
          {SPECS.map((spec) => (
            <div key={spec.label} className="px-6">
              <p className="text-[10px] font-bold text-[#8C7A6B] mb-1">{spec.label}</p>
              <p className="text-sm font-semibold text-[#2C1E16]">{spec.value}</p>
            </div>
          ))}
        </div>
      </section>


      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap items-center gap-2.5">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button

                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={
                  "px-5 py-2 rounded-full text-xs transition " +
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

        <span className="text-[14px] font-semibold text-[#8C7A6B]">
          Showing {filteredProducts.length} Artisanal Pieces
        </span>
      </section>

      
      <section className="flex flex-wrap gap-x-[2%] gap-y-8">
        {filteredProducts.map((product) => (
          <article
            key={product.id}
            className="w-full md:w-[48%] lg:w-[32%] bg-white border border-[#EDE2D5] rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div className="relative h-60 bg-[#F3E9DD] group overflow-hidden">
              <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-white text-[#2C1E16] text-[10px] font-bold">
                {product.badge}
              </span>
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex items-baseline justify-between gap-2 px-5 pt-5 mb-2">
              <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#2C1E16]">
                {product.title}
              </h3>
              <span className="text-sm font-bold text-[#9E3F1E]">{product.price}</span>
            </div>

            <p className="px-5 pb-4 text-xs text-[#6E6259] leading-relaxed">
              {product.description}
            </p>

            <div className="mt-auto px-5 py-4 border-t border-[#F3E9DD] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {product.colors.map((color) => (
                  <span
                    key={color}
                    style={{ backgroundColor: color }}
                    className="w-3 h-3 rounded-full"
                  />
                ))}
              </div>

              <a
                href={product.link}
                className="text-xs font-semibold text-[#2C1E16] hover:text-[#9E3F1E]"
              >
                Inspect Piece
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}