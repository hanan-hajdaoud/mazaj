import{useEffect,useState}from "react";

const MUGS_DATA=[
 {
id: "solstice-morning-mug",
name:"Solstice Morning Mug",
price: 38,
size: "12oz",
handleStyle:"Classic Loop",
tailText:".12oz Classic Loop",
badge:"Small Batch",
imgSrc:"img/solstice morning mug.jpg",
detailsHref:"#solstice morning mug",
glazeOptions:[
    {name: "Terracotta Speckle",dotClass:"bg-[#A84A28]"},
    {name: "Olive Sage",dotClass:"bg-[#5F6B4E]"},
    {name: "Creamy Oat",dotClass:"bg-[#EFE4D8]"},
  ],
 },

{
id: "Klin-fired-pour-over-mug",
name:"Klin-Fired Pour-Over Mug",
price: 44,
size: "16oz",
handleStyle:"Thumb-Rest",
tailText:".16oz Thumb-Rest",
badge:null,
imgSrc:"img/kiln-fired pour-over mug.jpg",
detailsHref:"#klin--fired-pour-over-mug",
glazeOptions:[
    {name: "Burnt Sienna ",dotClass:"bg-[#8A3B1E]"},
    {name: "Espresso Matte",dotClass:"bg-[#2B211D]"},
    {name: "Terracotta Speckle",dotClass:"bg-[#A84A28]"},
 ],
},

{
id: "cortado-yunomi-cup",
name:"Cortado Yunomi Cup",
price: 32,
size: "8oz",
handleStyle:"Handleless",
tailText:".8oz Handleless ",
badge:"New ",
imgSrc:"img/cortado yunomi cup.jpg",
detailsHref:"#cortado-yunomi-cup ",
glazeOptions:[
    {name: "Creamy Oat ",dotClass:"bg-[#EFE4D8]"},
    {name: "Olive Sage",dotClass:"bg-[#5F6B4E]"},
 ],
},

{
id: "meadow-steep-mug",
name:"Medow Steep Mug",
price: 38,
size: "12oz",
handleStyle:"Classic Loop",
tailText:".12oz Classic Loop",
badge:null,
imgSrc:"img/meadow steep mug.jpg",
detailsHref:"#meadow-steep-mug",
glazeOptions:[
    {name: "Olive Sage",dotClass:"bg-[#5F6B4E]"},
    {name: "Creamy Oat",dotClass:"bg-[#EFE4D8]"},
 ],
},

{
id: "roasters-flat-white-cup",
name:"Roasters Flat White Cup",
price: 34,
size: "8oz",
handleStyle:"Thumb-Reast",
tailText:".8oz.Thumb-Rest",
badge:null,
imgSrc:"img/roaster's flat white cup.jpg",
detailsHref:"#roasters-flat-white-cup",
glazeOptions:[
    {name: "Espresso Matte",dotClass:"bg-[#2B211D]"},
    {name: "Burnt Sienna ",dotClass:"bg-[#8A3B1E]"},
 ],
},

{
id: "fireside-broth-tea-mug",
name:"Fireside Broth & Tea Mug",
price: 42,
size: "16oz",
handleStyle:"Classic Loop",
tailText:".16oz.ClassicLoop",
badge:"Bestseller",
imgSrc:"img/fireside broth tea mug.jpg",
detailsHref:"#fireside-broth-and-tea-mug",
glazeOptions:[
    {name: "Creamy Oat ",dotClass:"bg-[#EFE4D8]"},
    {name: "Terracotta Speckle ",dotClass:"bg-[#A84A28]"},
 ],
},
];

const SIZES=["8oz","12oz","16oz"];

const GLAZES=[
    {name: "Terracotta Speckle",dotClass:"bg-[#A84A28]"},
    {name: "Burnt Sienna",dotClass:"bg-[#8A3B1E]"},
    {name: "Creamy Oat ",dotClass:"bg-[#EFE4D8]"},
    {name: "Olive Sage",dotClass:"bg-[#5F6B4E]"},
    {name: "Espresso Matte",dotClass:"bg-[#2B211D]"},
];

const HANDLE_STYLES=["Classic Loop","Thumb-Rest","Handleless"];

function getInitialCardGlazes(){
    const map={};
    MUGS_DATA.forEach((mug)=>{
        map[mug.id]=mug.glazeOptions[0].name;
    });
    return map;
}

export default function Mugs(){
    const[selectedSize,setSelectedSize]=useState(null);
    const[selectedGlaze,setSelectedGlaze]=useState(null);
    const[selectedHandle,setSelectedHandle]=useState(null);
    const[cardGlazes,setCardGlazes]=useState(getInitialCardGlazes);
    const[addedMugId,setAddedMugId]=useState(null);

    const[cart,setCart]=useState(()=>{
        try{
            const saved=localStorage.getItem("mazaj_cart");
            return saved? JSON.parse(saved):[];
        }catch{
            return [];
        }
    });

useEffect(()=>{
    try{
        localStorage.setItem("mazaj_cart",JSON.stringify(cart));
    }catch{

    }
},[cart]);

function toggleSize(size){
    setSelectedSize((prev)=>(prev===size ? null:size));
}

function toggleGlaze(glaze){
    setSelectedGlaze((prev)=>(prev===glaze? null:glaze));
}

function toggleHandle(handle){
    setSelectedHandle((prev)=>(prev===handle ? null:handle));

}

function handleResetFilters(e){
    e.preventDefault();
    setSelectedSize(null);
    setSelectedGlaze(null);
    setSelectedHandle(null);
}

function handleSelectCardGlaze(mugId,glazeName){
    setCardGlazes((prev)=>({
        ...prev,
        [mugId]:glazeName,
    }));
}

function handleQuickAdd(mug,activeGlaze){
    setCart((prev)=>{
        const existing=prev.find(
            (item)=>item.id===mug.id && item.glaze===activeGlaze
        );
        if(existing){
            return prev.map((item)=>
            item.id===mug.id && item.glaze===activeGlaze?{ ...item,qty:item.qty+1}:item);
        }

        return[
            ...prev,
            {
                id:mug.id,
                name: mug.name,
                price:mug.price,
                glaze:activeGlaze,
                size:mug.size,
                qty:1
            },
        ];
    });

    setAddedMugId(mug.id);
    setTimeout(()=>{
        setAddedMugId((current)=>(current===mug.id ? null:current));
    },1200);
    }
    
    const filteredMugs=MUGS_DATA.filter((mug)=>{
        const matchSize=!selectedSize || mug.size===selectedSize;
        const matchGlaze=!selectedGlaze || mug.glazeOptions.some((opt)=>opt.name===selectedGlaze);
        const matchHandle=!selectedHandle||mug.handleStyle===selectedHandle;
        return matchSize && matchGlaze && matchHandle;
    });
        const activeFilterClass="bg-[#2C221E] border-[#2C221E] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1.5";
        const idleFilterClass="bg-white border border-[#E6DCD3]  text-[#2C221E] text-xs px-3 py-1 rounded-full flex items-center gap-1.5 hover:border-[#9A4728]";


  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
        <section className="hero-section flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="hero-heading">
                <p className="kicker text-[11px] font-semibold tracking-wider text-[#9A4728] uppercase mb-2">01/SMALL-BATCH DRINKWARE ــــــWheel-Thrown Stoneware</p>
                <h1 className="font-serif-title text-4xl md:text-5xl font-normal text-[#2C221E]">Mugs &amp; Drinkware</h1>
            </div>

            <div className="max-w-md text-xs leading-relaxed text-[#6E6259]">
                <p>Shaped on the wheel from iron-rich stoneware and finished in<br/> tactile,food-safe glazes.Designed to hold warmth in your palms<br/> through unhurried morning rituals</p>
            </div>
        </section>

        <section className="filter-section bg-[#F6EFE9] border border-[#EDE3DA] rounded-2xl p-5 mb-8">
            <div className="filter-top flex items-center justify-between pb-4 mb-4 border-b border-[#EAE0D6]">
             <div className="flex items-center gap-2">
                <h2 className="text-xs font-semibold text-[#2C221E]">☷ Refine Collection</h2>
                <span className="pieces-count bg-white border border-[#E6DCD3] text-[#7A6F67] text-[10px] px-2 py-0.5 rounded-full">
                    {filteredMugs.length}{" "}
                    {filteredMugs.length===1?"piece":"pieces"}
                </span>
             </div>
                <a href="#reset-filters" className="reset-link text-[11px] text-[#9A4728] hover:text-[#9A4728] "
                 onClick={handleResetFilters}
                >
                    ↻ Reset Filters</a>
             </div>

            <div className="filter-groups grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="filter-group">
                <h3 className="text-[10px] font-semibold tracking-wider text-[#8B7F77] uppercase mb-2">SIZE</h3>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((size)=>(
                    <button
                    key={size}
                    type="button"
                    onClick={()=>toggleSize(size)}
                    className={selectedSize===size? activeFilterClass:idleFilterClass}
                    > {size} </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
                <h3 className="text-[10px] font-semibold tracking-wider text-[#8B7F77] uppercase mb-2">GLAZE</h3>
             <div className="flex flex-wrap gap-2">
                {GLAZES.map((glaze)=>(
                    <button
                    key={glaze.name}
                    type="button"
                    onClick={()=>toggleGlaze(glaze.name)}
                    className={selectedGlaze===glaze.name? activeFilterClass:idleFilterClass}
                    > 
                    <span className={`w-2.5 h-2.5 rounded-full ${glaze.dotClass}`}></span>
                    {glaze.name}
                    </button>
                ))}
             </div>
            </div>

            <div className="filter-group">
                <h3 className="text-[10px] font-semibold tracking-wider text-[#8B7F77] uppercase mb-2">HANDLE STYLE</h3>
              <div className="flex flex-wrap gap-2">
                {HANDLE_STYLES.map((handle)=>(
                   <button
                    key={handle}
                    type="button"
                    onClick={()=>toggleHandle(handle)}
                    className={selectedHandle===handle? activeFilterClass:idleFilterClass}
                    > 
                    {handle}
                    </button> 
                ))}
              </div>
            </div>
         </div>
        </section>

        {filteredMugs.length===0?(
            <p className="text-sm text-[#6E6259] py-8 text-center">NO mugs match the selected filters.</p>
            
        ):(
            <section className="product-grid grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredMugs.map((mug)=>{
                    const activeGlaze=cardGlazes?.[mug.id] || mug.glazeOptions[0]?.name;
                    return(
                        <article key={mug.id} className="product-card bg-white border border-[#EFE7DF] rounded-2xl p-3 flex flex-col justify-between">
                          <div>
                            <div className="product-media relative rounded-xl overflow-hidden mb-3">
                                {mug.badge &&(
                                    <span className="product-badge absolute top-3 left-3 bg-[#4A4E3B] text-white text-[10px] font-medium px2.5 py-0.5 rounded-full">
                                        {mug.badge}
                                    </span>
                                )}
                                <img
                                src={mug.imgSrc}
                                alt={mug.name}
                                width="300"
                                className="w-full h-64 object-cover"
                                />
                                <div className="glaze-dots absolute bottom-3 right-3 bg-white/90 px-2 py-1 rounded-full flex items-center gap-1.5">
                                {mug.glazeOptions.map((option)=>{
                                    const isChosen=activeGlaze===option.name;
                                    return(
                                        <button
                                        key={option.name}
                                        type="button"
                                        title={option.name}
                                        aria-label={option.name}
                                        onClick={()=>
                                            handleSelectCardGlaze(mug.id,option.name)
                                        }
                                        className={`w-3 h-3 rounded-full ${option.dotClass} ${
                                           isChosen
                                           ? "ring-2 ring-offset-1 ring-[#2C221E]":"opacity-75 hover:opacity-100"}`}
                                        ></button>
                                    );
                                })}
                                </div>
                            </div>

                            <div className="product=header flex items-center justify-between px-1">
                              <h3 className="font-serif-title text-base font-medium text-[#2C221E]">
                                {mug.name}
                              </h3>
                              <span className="product-price text-sm font-semibold text-[#2C221E]">
                                ${mug.price}
                              </span>
                            </div>
                            <p className="product-specs text-[11px] text-[#7A6F67] px-1 mt-0.5 mb-4">
                                {activeGlaze}
                                {mug.tailText}
                            </p>
                        </div>

                        <div className="product-footer flex items-center justify-between pt-3 px-1 border-t border-[#F4ECE4]">
                            <a
                            href={mug.detailsHref}
                            className="text-xs font-medium text-[#9A4728] hover:underline"
                            >Inspect Details</a>

                            <button
                            className="quick-add-btn bg-[#F5EDE4] text-xs font-medium px-3 py-1 rounded-md hover:bg-[#2C221E] hover:text-white"
                             type="button"
                             onClick={()=>handleQuickAdd(mug,activeGlaze)}
                             >
                                {addedMugId===mug.id?"Added ✓":"Quick Add"}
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
        
        
       
