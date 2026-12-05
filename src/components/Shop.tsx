import SidePanel from "./SidePanel";
import SortBy from "./SortBy";
import trimmerImage from "../assets/trimmer.jpeg"

export default function Shop() {
    return (
        <section
            aria-label="shop-section"
            id="shop"
            className="relative bg-gray-100 h-full flex flex-col overflow-hidden"
        >
            {/* Sticky Shop Header */}
            <header className="
                shrink-0 z-50
                h-20
                flex w-full justify-between items-center
                px-16
                bg-white
                shadow-sm
            ">
                <span className="text-3xl">Shop</span>
                <SortBy />
            </header>

            {/* Shop Content */}
            <div className="
                flex-1 min-h-0 overflow-y-auto
                grid grid-cols-[280px_1fr]
                gap-6 p-4 items-start
            ">
                <SidePanel />

                <div aria-label="products-container" className="grid grid-cols-4 gap-4">
                    {/* Product cards will appear here */}
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <img src={trimmerImage} alt="Product" className="w-full h-60 object-full mb-2" />
                        <h3 className="text-lg font-semibold w-full truncate h-8" title="GRENARO Mic for YouTube Wireless, 3-Level Adjustable Noise Reduction Mic Wireless,S12 Wireless Microphone for Youtubers with LED Indicator Light (Single Channel Type-C Port Version)">
                            GRENARO Mic for YouTube Wireless, 3-Level Adjustable Noise Reduction Mic Wireless,S12 Wireless Microphone for Youtubers with LED Indicator Light (Single Channel Type-C Port Version)
                        </h3>
                        <p className="mb-2">Rating: 4.5/5</p>
                        <p className="text-xl font-bold mb-1">₹1,999</p>
                        <div className="flex gap-2">
                            <button className="mt-2 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition cursor-pointer">Add to Cart</button>
                            <button className="mt-2 w-full bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300 transition cursor-pointer">View Details</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}