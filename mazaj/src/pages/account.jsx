export default function Account() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
       <div className="flex justify-between gap-[30px] items-center">
        <div className="flex flex-col">
           <p className="text-[#A23E18] text-[16px] font-medium">COLLECTOR PORTAL & STUDIO</p>
           <p className="font-bold text-[36px] font-serif text-[#2C1E16]">Hearth & Clay Sanctuary</p>
           <p className="text-[#7A6B63]">Manage your small-batch ceramic acquisitions, explore our kiln-firing <br/>heritage, or consult our studio care guides.</p>
        </div>
        <div className="flex flex-wrap bg-[#F6E6DF] rounded-xl p-[15px] gap-[15px] max-w-[500px] justify-start items-center">
          <div className="rounded-xl bg-[#A23E18] text-white px-[12px] py-[7px]">Account & Orders</div>
          <div>Collector Sign In</div>
          <div>Our Craftsmanship</div>
          <div>Care & Contact</div>
        </div>
    </div>
    <br/>
    <br/>


    <div className="flex gap-[30px]">
        <div className=" flex flex-col w-[40%] bg-[#FCEEE8] rounded-xl justify-between p-[40px] gap-[30px]">
            <div className="flex gap-[15px] w-full">
             <img src="/image/clara.png" alt="clara vance" className="w-20 h-20 rounded-full object-cover"/>
                <div className="flex flex-col w-full">
                    <div className="flex justify-between items-center">
                  <p className="text-[#2D5A3C] font-medium text-[18px]">PATRON SINCE 2023</p>
                  <p className="bg-[#D9E6C3] rounded-full px-[7px] py-[3px]">Kiln Club</p>
                    </div>
                  <p className="text-[#2C1E16] font-bold font-serif text-[25px]">Clara Vance</p>
                  <p className="text-[#7A6B63]">clara.vance@example.com</p>
                </div>
            </div>
            <div className="flex rounded-xl bg-white justify-start gap-[100px] p-[20px]">
                <div>
                  <p className="font-serif text-[24px] font-bold text-[#A23E18]">14</p>
                  <p className="text-[#6E5D55] text-[15px]">Pieces</p>
                </div>
                <div>
                  <p className="font-serif text-[24px] font-bold text-[#2C1E16]">2</p>
                  <p className="text-[#6E5D55] text-[15px]">In Transit</p>
                </div>
                <div>
                  <p className="font-serif text-[24px] font-bold text-[#4A6B53]">380</p>
                  <p className="text-[#6E5D55] text-[15px]">Clay Pts</p>
                </div>
                
              </div>
 
         </div>
        
        

         <div className="flex flex-col w-[60%] bg-[#FCE6DC] rounded-xl p-[40px] gap-[30px]">
            <div className="flex justify-between items-center">
                <div className="flex flex-col">
             <p className="text-[#A23E18] font-medium text-[16px]">ACTIVE SHIPMENT • #HC-4092</p>
             <p className="text-[#231710] font-bold font-serif text-[25px]">Sienna Speckled Pour-Over Set</p>
                </div>
             <p className="rounded-full bg-[#FAD2C3] font-medium text-[15px] px-[12px] py-[7px]">🚚 Out for Delivery</p>
            </div>
          <div>
            <div className="rounded-full bg-[#ECD2C6] w-full h-[10px]">
                <div className="rounded-full bg-[#A23E18] h-[10px] w-[80%]"></div>
            </div>

            <div className="flex justify-between text-[#4A3B32] mt-[8px]">
              <div>Kiln Fired</div>
              <div>Glaze Inspected</div>
              <div>Packed in Straw</div>
              <div className="text-[#A23E18]">Arriving Today</div>
            </div>
           </div>

           <div className="flex justify-between rounded-xl bg-white px-[22px] py-[18px] items-center">
            <div className="text-[#4A3B32] text-[18px]">🍃 Carbon-neutral studio courier • Portland, OR</div>
            <a href="#" className="text-[#A23E18] font-medium text-[20px] hover:underline cursor-pointer">Track Package</a>
           </div>
         </div>
     </div>
        <br/>
        <br/>

        <div className="flex justify-between items-center">
          <p className="font-bold font-serif text-[30px] text-[#2C1E16]">Recent Order History</p>
          <p className="text-[#6E5D55]">3 Recent Acquisitions</p>
        </div>
        <br/>

        <div className="flex justify-between gap-[25px]" >
             <div className="flex flex-col rounded-xl bg-[#FCEEE8] p-[30px] gap-[20px] w-1/3">
               <div className="flex justify-between items-center">
                <p className="text-[#6E5D55] font-medium">#HC-4092 • Oct 18</p>
                <p className="text-[#A23E18] bg-[#FAD2C3] rounded-full px-[10px] py-[3px] font-medium">In Transit</p>
               </div>
               <div className="flex gap-[15px] items-center">
                <img src="\image\Sienna .png" className="w-20 h-20 rounded-xl object-cover"/>
                   <div className="flex flex-col">
                <p className="text-[#2C1E16] text-[24px] font-bold">Sienna Pour-Over Set</p>
                <p className="text-[#6E5D55]">Qty: 1 • $118.00</p>
                   </div>
               </div>
             </div>

              <div className="flex flex-col rounded-xl bg-[#FCEEE8] p-[30px] gap-[20px] w-1/3">
               <div className="flex justify-between items-center">
                <p className="text-[#6E5D55] font-medium">#HC-3910 • Sep 04</p>
                <p className="text-[#2D5A3C] bg-[#D9E6C3] rounded-full px-[10px] py-[3px] font-medium">Delivered</p>
               </div>
               <div className="flex gap-[15px] items-center">
                <img src="\image\Stoneware .png" className="w-20 h-20 rounded-xl object-cover"/>
                   <div className="flex flex-col">
                <p className="text-[#2C1E16] text-[24px] font-bold">Oatmeal Stoneware Plates</p>
                <p className="text-[#6E5D55]">Set of 4 • $164.00</p>
                   </div>
               </div>
             </div>

              <div className="flex flex-col rounded-xl bg-[#FCEEE8] p-[30px] gap-[20px] w-1/3">
               <div className="flex justify-between items-center">
                <p className="text-[#6E5D55] font-medium">#HC-3744 • Jul 22</p>
                <p className="text-[#2D5A3C] bg-[#D9E6C3] rounded-full px-[10px] py-[3px] font-medium">Delivered</p>
               </div>
               <div className="flex gap-[15px] items-center">
                <img src="\image\candle2.png" className="w-20 h-20 rounded-xl object-cover"/>
                   <div className="flex flex-col">
                <p className="text-[#2C1E16] text-[24px] font-bold">Cedar & Fig Vessel Candle</p>
                <p className="text-[#6E5D55]">Qty: 2 • $76.00</p>
                   </div>
               </div>
             </div>
        </div>
    </main>
  );
}

