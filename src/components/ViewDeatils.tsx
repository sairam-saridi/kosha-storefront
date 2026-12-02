

export default function ViewDetails() {
    return (
        <div aria-label="cart-container"  
         className="fixed inset-0 z-100 bg-[rgba(60,40,55,0.35)] backdrop-blur-sm flex justify-center items-center p-5">
      <section aria-label="cart-section" role="dialog" 
               aria-modal="true" onClick={event => event.stopPropagation()}
               className="w-full max-w-[93vw] h-full max-h-[85vh] overflow-y-auto 
               rounded-lg shadow-[0_15px_45px_rgba(80,40,65,0.15)]
               animate-[modalAppear_0.2s_ease] bg-gray-300 flex gap-4 p-8">
        <div aria-label="shopping-cart" className="bg-white w-[75%] p-8 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
          <h1 className="text-[45px] font-medium mb-4">Shopping Cart</h1>
          <hr className="border-gray-200 shadow-lg"></hr> 
          <section className="flex">
            <img src="/placeholder.svg" alt="Product" className="w-full h-48 object-cover mb-2" />
            <section>
              <h3 className="text-lg font-semibold">Product Name</h3>
              <p className="text-xl font-bold">₹1,999</p>
              <p>Rating: 4.5/5</p>
              <section>
                <button>-</button>
                <span>1</span>
                <button>+</button>
              </section>
              <button>{icons.delete} Remove</button>
            </section>
          </section>
        </div>
        <div aria-label="sub-total" className="bg-white w-[25%] h-50 p-4 flex flex-col gap-4 rounded-xl  shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
            <h2>Sub-total: ₹1,999</h2>
            <button>Proceed to Buy</button>
        </div>
          </section>    
    </div>
    )
}