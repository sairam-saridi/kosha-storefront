import type { Product } from "../data/products.ts";

interface ViewDetailsProps {
  product: Product;
  onClose: () => void;
}

export default function ViewDetails({ product, onClose }: ViewDetailsProps) {
    return (
      <div onClick={onClose} aria-label="cart-container"  
           className="fixed inset-0 z-100 bg-[rgba(60,40,55,0.35)] backdrop-blur-sm flex justify-center items-center p-5">
        <section onClick={(e) => e.stopPropagation()} aria-label="cart-section" role="dialog" 
                aria-modal="true" 
                className="w-full max-w-[93vw] h-full max-h-[85vh] overflow-y-auto 
                rounded-lg shadow-[0_15px_45px_rgba(80,40,65,0.15)]
                animate-[modalAppear_0.2s_ease] bg-gray-300 flex gap-4 p-8">
          <div aria-label="view-details" className="flex gap-4 bg-white w-full p-8 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
            <img  src={product.image} alt={product.name} className=" w-[50%] h-full object-fill" />
            <section className="w-[40%] h-90 flex flex-col gap-4 justify-center mt-4">
              <h3 className=" w-full text-[3rem] font-normal">{product.name}</h3>
               <div className="flex items-center gap-2">
                  <div className="flex text-3xl">
                      {Array.from({ length: 5 }, (_, index) => (
                          <span
                              key={index}
                              className={
                                  index < product.rating
                                      ? "text-amber-400"
                                      : "text-gray-300"
                              }
                          >
                              ★
                          </span>
                      ))}
                  </div>

                  <span className="text-2xl text-gray-700">
                      {product.rating}
                  </span>
                </div>
              <p className="text-5xl font-bold">₹{product.price.toLocaleString("en-IN")}</p>
            </section>
            <button
                type="button"
                className="w-16 h-16 rounded-full
                    text-[60px] text-black hover:bg-gray-300
                    hover:text-gray-900 transition-colors
                    duration-200 flex items-center
                    justify-center cursor-pointer"
                aria-label="Close popup"
                onClick={onClose}
            >
                ×
            </button>
          </div>
        </section>    
      </div>
    );
}