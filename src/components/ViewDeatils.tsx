import trimmerImage from "./assets/trimmer.jpeg"

export default function App() {
    return (
      <div aria-label="cart-container"  
           className="fixed inset-0 z-100 bg-[rgba(60,40,55,0.35)] backdrop-blur-sm flex justify-center items-center p-5">
        <section aria-label="cart-section" role="dialog" 
                aria-modal="true" onClick={event => event.stopPropagation()}
                className="w-full max-w-[93vw] h-full max-h-[85vh] overflow-y-auto 
                rounded-lg shadow-[0_15px_45px_rgba(80,40,65,0.15)]
                animate-[modalAppear_0.2s_ease] bg-gray-300 flex gap-4 p-8">
          <div aria-label="view-details" className="flex gap-4 bg-white w-full p-8 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
            <img src={trimmerImage} alt="Product" className=" w-[50%] h-full object-fill" />
            <section className="w-[40%] h-90 flex flex-col gap-4 justify-center mt-4">
              <h3 className=" w-full text-[2rem] font-normal">ROSIER A2 Gir Cow Ghee (250 ml) | Traditional Bilona Method A2 Cow Ghee | Grassfed, Pure and Healthy Desi Cow Ghee (Glass Bottle - 250 ML) by ROSIER</h3>
              <p className="text-2xl">Rating: 4.5/5</p>
              <p className="text-4xl font-bold">₹1,999</p>
            </section>
          </div>
        </section>    
      </div>
    )
}