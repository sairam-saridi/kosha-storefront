import { useState } from "react";
import { icons } from "../icons.tsx";
import trimmerImage from "./assets/trimmer.jpeg"
export default function Cart()
{
      const [quantity, setQuantity] = useState(1);
      
    return (
        <div aria-label="cart-container"  
         className="fixed inset-0 z-100 bg-[rgba(60,40,55,0.35)] backdrop-blur-sm flex justify-center items-center p-5">
      <section aria-label="cart-section" role="dialog" 
               aria-modal="true" onClick={event => event.stopPropagation()}
               className="w-full max-w-[93vw] h-full max-h-[85vh] overflow-y-auto 
               rounded-lg shadow-[0_15px_45px_rgba(80,40,65,0.15)]
               animate-[modalAppear_0.2s_ease] bg-gray-300 flex gap-4 p-8">
        <div aria-label="shopping-cart" className="bg-white w-[75%] p-8 rounded-xl overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
          <h1 className="text-[45px] font-medium mb-4">Shopping Cart</h1>
          <hr className="border-gray-200 shadow-lg mb-8"></hr> 
          <section className="flex gap-4 w-full h-58 border-b-[3px] border-gray-200 pb-4 mb-10">
            <img src={trimmerImage} alt="Product" className="w-[20%] h-55 object-fill" />
            <section className="w-[80%] h-55 flex flex-col gap-2 justify-between">
              <h3 className=" w-full text-2xl font-normal">ROSIER A2 Gir Cow Ghee (250 ml) | Traditional Bilona Method A2 Cow Ghee | Grassfed, Pure and Healthy Desi Cow Ghee (Glass Bottle - 250 ML)
by ROSIER</h3>
              <p className="text-lg">Rating: 4.5/5</p>
              <p className="text-xl font-bold">₹1,999</p>
                <div className="w-[130px] h-[40px] rounded-full border-[3px] border-[#F4D21F] bg-white flex items-center justify-between px-3">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-2xl font-semibold text-black leading-none cursor-pointer">
                    −
                  </button>
                  <span className="text-lg font-semibold text-black">
                    {quantity}
                  </span>
                  <button onClick={() => setQuantity(q => q + 1)} className="text-2xl font-semibold text-black leading-none cursor-pointer">
                    +
                  </button>
              </div>
              <button className="w-30 h-10 flex justify-center items-center hover:bg-blue-100 gap-1 text-blue-500 font-semibold cursor-pointer [&_svg]:stroke-current">
                {icons.delete}
                Remove
            </button>
            </section>
          </section>
        </div>
        <div aria-label="sub-total" className="flex flex-col bg-white w-[25%] h-50 p-4 flex flex-col gap-4 rounded-xl  shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
            <h2 className="text-2xl mt-4 mb-4">Subtotal({quantity} items): ₹{quantity * 1999}.00</h2>
            <button className="bg-yellow-400 text-xl text-black hover:bg-yellow-500 py-2 px-4 rounded-3xl cursor-pointer">
              Proceed to Buy
            </button>
        </div>
          </section>    
    </div>
    )
}