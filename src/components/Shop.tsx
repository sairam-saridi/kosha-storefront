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

                <div>
                    {/* Product cards will appear here */}
                </div>
            </div>
        </section>
    );
}