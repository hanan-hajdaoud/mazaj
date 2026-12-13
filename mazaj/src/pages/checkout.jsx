export default function Checkout() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="mx-auto max-w-7xl">

	      <p className="text-[#2C1E16]">01/BAG ●<span class="text-[#A23E18]"> 02/CHECKOUT</span> </p>
	  <div className="flex text-[#390C00] justify-between items-end">
          <h1 className="text-[36px] font-bold font-serif">Your Studio Bag</h1>
	      <p >Small-batch ceramics packed in 100% plastic-free honeycomb kraft.</p>
	  </div>
      <br/> 
	  

	<div className="flex gap-[30px] items-start">


		<div className="flex flex-col gap-[20px] w-[60%]">

			<div className="flex gap-[20px] p-[20px] bg-white rounded-xl" >
          <img src="\image\mugs.png" alt="mugs" className="rounded-xl w-24 h-24"/>
		  <div className="flex flex-col  w-full">
		  <div className="flex justify-between items-end">
               <p className="text-[#A23E18]">Mugs & Drinkware</p>
			   <p>×</p>
			</div>
		  <p className="font-bold text-[20px]">Speckled Terracotta Morning Mug</p>
		  <p className="text-[14px]">12 oz . Raw Clay Base & Satin Glaze</p>
		  <div className="flex justify-between items-center">
			<div className=" flex  items-center gap-[10px] border rounded-xl px-[12px] py-[2px] mt-[5px]"><button>-</button><span>1</span><button>+</button></div>
			<p className="font-bold">$38.00</p>
		  </div>
		  </div>
            </div>

			<div className="flex gap-[20px] p-[20px] bg-white rounded-xl" >
		  <img src="\image\Plates.png" alt="Plates" className="rounded-xl w-24 h-24"/ >
		  <div className="flex flex-col  w-full">
			<div className="flex justify-between items-end">
               <p className="text-[#A23E18]">Plates & Tableware</p>
			   <p>×</p>
			</div>
		  <p className="font-bold text-[20px]">Raw Rim Stoneware Pasta Bowl</p>
		  <p className="text-[14px]">8.5 in . Oat Matte Interior</p>
          <div className="flex justify-between items-center">
			<div className=" flex  items-center gap-[10px] border rounded-xl px-[12px] py-[2px] mt-[5px]"><button>-</button><span>1</span><button>+</button></div>
			<p className="font-bold">$46.00</p>
		  </div>
		  </div>
			</div>

			<div className="flex gap-[20px] p-[20px] bg-white rounded-xl">
		  <img src="\image\candle1.png" alt="Scented Candles" className="rounded-xl w-24 h-24"/>
		  <div className="flex flex-col  w-full">
		  <div className="flex justify-between items-end">
               <p className="text-[#A23E18]">Scented Candles</p>
			   <p>×</p>
			</div>
		  <p className="font-bold text-[20px]">Cedarwood & Wild Sage Candle</p>
		  <p className="text-[14px]">9 oz . 55-Hour Clean Soy Burn</p>
		 <div className="flex justify-between items-center">
			<div className=" flex  items-center gap-[10px] border rounded-xl px-[12px] py-[2px] mt-[5px]"><button>-</button><span>1</span><button>+</button></div>
			<p className="font-bold">$34.00</p>
		  </div>
        </div>
		</div>

		<div className="border rounded-xl bg-[#F6E6DF] p-[20px]">

			<div className="flex justify-between">
			<div className="flex gap-[15px]">
			<span className="rounded-full bg-[#DCE8C5] w-10 h-10  flex items-center justify-center ">🎁</span>
			<div className="flex flex-col">
                <p className="inline-block font-bold ">Artisanal Gift Wrapping <span className=" rounded-xl bg-[#DCE8C5] px-[5px] py-[.5px] ">+$6.00</span></p>
		        <p>Hand-wrapped in textured kraft paper, linen twine, and a sprig of dried eucalyptus.</p>
			</div>
			</div>
			<button className=" rounded-full w-11 h-6 bg-[#EAD5CC] p-[4px] flex items-center">
				<span className="rounded-full bg-white w-4 h-4"></span>
			</button>
		   </div>
           
		   <br/>
		   <div className="flex justify-between">
			 <label className="font-bold">Custom Gift Note</label>
			 <p>0 / 180</p>
		   </div>
          <textarea rows="3" placeholder="Write a warm, personal message to be handwritten on our cotton-rag studio card..." className="w-full rounded-xl p-[12px] m-[3px] "></textarea>		
		  </div>
          </div>
		



		  


	    <div className="flex flex-col gap-[20px] w-[40%]">
           
			<div className="flex flex-col rounded-xl bg-[#FAF0EC] p-[20px] gap-[20px]">
				<div className="flex justify-between">
					<p className="font-serif font-bold text-[28px] text-[#390C00] ">Shipping Estimator</p>
					<span className="text-[20px]">🚚</span>
				</div>
				<div className="flex justify-between gap-[12px]">
					<input type="text" placeholder="Enter ZIP / Postal Code" className="rounded-xl p-[10px] w-full"/>
                    <button type="submit" className="bg-[#EAD5CC] rounded-xl py-[10px] px-[20px] text-[#2C1E16] font-medium">Estimate</button>
				</div>
				  <div className=" flex rounded-xl justify-between bg-white p-[20px]" >
					<div className="flex gap-[8px] items-center" >
					  <input type="radio" name="choice" className="accent-[#A23E18]" checked/>
					    <div className="flex flex-col text-[#390C00]">
						  <span className="font-bold"> Standard Ground</span>
					      <p>4-6 business days</p>
					    </div>
					</div>
					 <p className="text-[#7A6A63]">Free</p>
				  </div>
				  <div className="flex rounded-xl justify-between bg-white p-[20px]">
					<div className="flex gap-[8px] items-center">
				      <input type="radio" name="choice"className="accent-[#A23E18]"/>
					  <div clasclassNames="flex flex-col text-[#390C00]">
					    <span className="font-bold">Express Studio Air</span>
					    <p>2 business days</p>
					  </div>
					</div>
					  <p>$14.00</p>
				  </div>
			</div>
            

			<div className="flex flex-col rounded-xl bg-[#F6E6DF] p-[20px] gap-[10px]">
				<p className="font-serif font-bold text-[28px] text-[#390C00]">Order Summary</p>
				<div className="flex justify-between gap-[12px]">
					<input type="text" placeholder="PROMO CODE (TRY HEARTH10)" class="w-full rounded-lg p-[10px]"/>
					<button type="submit" className="bg-[#EAD5CC] rounded-lg py-[10px] px-[20px] font-medium text-[#2C1E16]">Apply</button>
				</div>
				<div className="flex justify-between text-[#4A3B35] mt-[10px]">
					<p>Subtotal</p>
					<p>$118.00</p>
				</div>
				<div className="flex justify-between text-[#4A3B35]">
					<p>Shipping</p>
					<p>Free</p>
				</div>
				<div className="flex justify-between text-[#4A3B35]">
					<p>Estimated Tax</p>
					<p>$9.44</p>
				</div>
				<div className="flex justify-between bg-[#FAF0EC] font-bold p-[20px] rounded-b-xl items-center -mx-[20px] ">
					<p className="text-[#2C1E16]">Total</p>
					<p className="text-[#A23E18] font-serif text-[25px]">$127.44</p>
				</div>
			</div>


			<div className="flex flex-col bg-white rounded-xl p-[20px] gap-[20px]">
               <div className="flex justify-between items-center">
                 <p className="font-serif font-bold text-[28px] text-[#390C00] ">Secure Payment</p>
				 <p className="text-[#7A6A63] text-[14px]">🔒 256-bit SSL</p>
               </div>
			   <div className="flex bg-[#FAF0EC] rounded-xl p-[6px]">
                    <button type="button" className="w-[50%] bg-white rounded-lg font-medium text-[#390C00] py-[8px]">💳 Card</button>
				    <button type="button" className="w-[50%] rounded-xl font-medium text-[#7A6A63] py-[8px]">📱 Apple Pay</button>
			   </div>
			   <div>
				<label className="text-[14px] font-medium text-[#2C1E16]">Card Number</label>
				<input type="text" placeholder="4242•••• ••••4242" className="w-full bg-[#FAF0EC] rounded-xl p-[10px]"/>
			   </div>
			   <div className="flex gap-[10px] justify-between ">
				 <div className="w-[50%]">
				  <label className="text-[14px] font-medium text-[#2C1E16]">Expiry</label>
				  <br/>
				  <input type="text" placeholder="MM / YY" className="rounded-xl bg-[#FAF0EC] p-[10px] w-full"/>
				 </div>
				 <div className="w-[50%]">
				  <label className="text-[14px] font-medium text-[#2C1E16]">CVC</label>
				  <br/>
				  <input type="text" placeholder="123" className="rounded-xl bg-[#FAF0EC] p-[10px] w-full"/>
				 </div>
			   </div>

			   <button type="submit" className="text-white bg-[#A23E18] rounded-xl px-[10px] py-[15px] font-bold">Complete Order →</button>
			</div>

		</div>

	</div>
	 
</div>
    </main>
  );
}