export default function Wishlist() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
       <div className="flex justify-between items-center  mb-[25px]">
        <p className="font-serif font-bold text-[#2C1E16] text-[36px]">Saved Wishlist</p>
        <p className="text-[#6E5D55] text-[14px]">Curated for your table</p>
      </div>


    <div className="flex flex-col gap-[30px]">
        <div className="flex gap-[30px]">
            <div className="flex flex-col bg-white rounded-xl p-[20px] w-1/2 gap-[20px]">
                <div className="relative">
                <img src="\image\Matcha .png" alt="Moss Glaze Matcha Bowl" className="rounded-xl object-cover w-full h-[400px]"/>
                <div className="absolute top-3 right-3 bg-white rounded-full w-14 h-14 flex justify-center items-center text-[26px]">♡</div>
                </div>
                <div className="flex flex-col gap-[6px]">
                <p className="text-[#2C1E16] font-bold text-[30px]">Moss Glaze Matcha Bowl</p>
                  <div className="flex justify-between items-center">
                   <p className="text-[#6E5D55] text-[20px]">$48.00</p>
                   <p className="text-[#A23E18] font-medium text-[16px] hover:underline cursor-pointer">Add to Bag</p>
                  </div>
             </div>
            </div>
         <div className="flex flex-col bg-white rounded-xl p-[20px] w-1/2 gap-[20px]">
             <div className="relative">
                <img src="\image\Terracotta .png" alt="Moss Glaze Matcha Bowl" className="rounded-xl object-cover w-full h-[400px]"/>
                <div className="absolute top-3 right-3 bg-white rounded-full w-14 h-14 flex justify-center items-center text-[26px]">♡</div>
                </div>
             <div className="flex flex-col gap-[6px]">
                <p className="text-[#2C1E16] font-bold text-[30px]">Fluted Terracotta Pitcher</p>
                  <div className="flex justify-between items-center">
                   <p className="text-[#6E5D55] text-[20px]">$84.00</p>
                   <p className="text-[#A23E18] font-medium text-[16px] hover:underline cursor-pointer">Add to Bag</p>
                  </div>
             </div>
            </div>
        </div>


        <div className="flex gap-[30px]">
            <div className="flex flex-col bg-white rounded-xl p-[20px] w-1/2 gap-[20px]">
               <div className="relative">
                <img src="\image\Espresso .png" alt="Moss Glaze Matcha Bowl" className="rounded-xl object-cover w-full h-[400px]"/>
                <div className="absolute top-3 right-3 bg-white rounded-full w-14 h-14 flex justify-center items-center text-[26px]">♡</div>
                </div>
                <div className="flex flex-col gap-[6px]">       
                 <p className="text-[#2C1E16] font-bold text-[30px]">Pinched Espresso Duo</p>
                  <div className="flex justify-between items-center">
                   <p className="text-[#6E5D55] text-[20px]">$42.00</p>
                   <p className="text-[#A23E18] font-medium text-[16px] hover:underline cursor-pointer">Add to Bag</p>
                  </div>
             </div>
            </div>
         <div className="flex flex-col bg-white rounded-xl p-[20px] w-1/2 gap-[20px]">
                <div className="relative">
                <img src="\image\Candle3.png" alt="Moss Glaze Matcha Bowl" className="rounded-xl object-cover w-full h-[400px]"/>
                <div className="absolute top-3 right-3 bg-white rounded-full w-14 h-14 flex justify-center items-center text-[26px]">♡</div>
                </div>
             <div className="flex flex-col gap-[6px]">
                <p className="text-[#2C1E16] font-bold text-[30px]">Wild Sage Lidded Candle</p>
                  <div className="flex justify-between items-center">
                   <p className="text-[#6E5D55] text-[20px]">$38.00</p>
                   <p className="text-[#A23E18] font-medium text-[16px] hover:underline cursor-pointer">Add to Bag</p>
                  </div>
             </div>
            </div>
        </div>

    </div>
    </main>
  );
}