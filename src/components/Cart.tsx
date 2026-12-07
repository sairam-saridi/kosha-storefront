import { useState } from "react";
import { icons } from "../icons.tsx";
import type { Product } from "../data/products.ts";

interface CartProps {
  cartItems: Product[];
}

export default function Cart({ cartItems }: CartProps)
{
      const [quantity, setQuantity] = useState(1);
      const [cart, setCart] = useState<Product[]>(cartItems);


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
          {cart.map((item) => (
            <section className="flex gap-4 w-full h-58 border-b-[3px] border-gray-200 pb-4 mb-10">
              <img  src={item.image} alt={item.name} className="w-[20%] h-55 object-fill" />
              <section className="w-[80%] h-55 flex flex-col gap-2 justify-between">
                <h3 className=" w-full text-2xl font-normal">{item.name}</h3>
                <div className="flex items-center gap-2">
                  <div className="flex text-3xl">
                      {Array.from({ length: 5 }, (_, index) => (
                          <span
                              key={index}
                              className={
                                  index < item.rating
                                      ? "text-amber-400"
                                      : "text-gray-300"
                              }
                          >
                              ★
                          </span>
                      ))}
                  </div>

                  <span className="text-2xl text-gray-700">
                      {item.rating}
                  </span>
                </div>
                <p className="text-xl font-bold">₹{item.price.toLocaleString("en-IN")}</p>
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
              <button onClick={() => setCart(cart => cart.filter((i) => i.id !== item.id))} className="w-30 h-10 flex justify-center items-center hover:bg-blue-100 gap-1 text-blue-500 font-semibold cursor-pointer [&_svg]:stroke-current">
                {icons.delete}
                Remove
              </button>
            </section>
          </section>
        ))}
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