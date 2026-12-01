import SidePanel from "./SidePanel";
import SortBy from "./SortBy";

export default function Shop() {
    return (
        <section
            aria-label="shop-section"
            id="shop"
            className="relative bg-gray-100 min-h-screen"
        >
            {/* Sticky Shop Header */}
            <header className="
                sticky top-0 z-50
                h-20
                flex w-full justify-between items-center
                px-16
                bg-white
                shadow-sm
                mb-4
            ">
                <span className="text-3xl">Shop</span>
                <SortBy />
            </header>

            {/* Shop Content */}
            <div className="
                grid grid-cols-[280px_1fr]
                gap-6 p-4 items-start
            ">
                <SidePanel />

                <div aria-label="products-container" className="grid grid-cols-4 gap-4">
                    {/* Product cards will appear here */}
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <img src="/placeholder.svg" alt="Product" className="w-full h-48 object-cover mb-2" />
                        <h3 className="text-lg font-semibold">Product Name</h3>
                        <p className="text-xl font-bold">₹1,999</p>
                        <p>Rating: 4.5/5</p>
                        <button className="mt-2 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition cursor-pointer">Add to Cart</button>
                        <button className="mt-2 w-full bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300 transition cursor-pointer">View Details</button>
                    </div>
                    
                </div>
            </div>
        </section>
    );
}