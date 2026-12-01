import { icons } from "../icons.tsx";
import { useState } from "react";

export default function SidePanel() {

    const [activeCategory, setActiveCategory] = useState("All Products");
    const [maxPrice, setMaxPrice] = useState(500);
    const [minRating, setMinRating] = useState<number | null>(null);

    const categories = [
        { name: "All Products", icon: icons.allproducts },
        { name: "Electronics", icon: icons.electronics },
        { name: "Accessories", icon: icons.accessories },
        { name: "clothing", icon: icons.clothing },
        { name: "Sports", icon: icons.sports }
    ];

    return (

        /* OUTER PANEL: STICKY */
        <aside className="
            sticky top-40 z-40 self-start
            w-full
            h-[calc(88vh-6rem)]
            overflow-hidden
            rounded-3xl
            bg-white
            shadow-[0_4px_20px_rgba(0,0,0,0.08)]
        ">

            {/* INNER PANEL: SCROLLABLE */}
            <div className="
                h-full
                overflow-y-auto
                overscroll-contain
                flex flex-col
                items-start
                px-8 pb-10 gap-2
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
            ">

                {/* Filter Heading */}
                <div className="
                    sticky top-0 z-50
                    bg-white
                    flex items-center pb-2
                    text-[30px] text-center gap-1 w-full
                    shadow-[0_2px_5px_rgba(0,0,0,0.10)]
                    [&>svg]:w-6 [&>svg]:h-6
                ">
                    {icons.filter}
                    <h1>Filter</h1>
                </div>

                 {/* Price Filter */}
                <div
                    aria-label="filter-by-price"
                    className="w-full flex flex-col gap-2"
                >

                    <h2 className="text-[20px] font-medium">
                        Price Range
                    </h2>

                    <input
                        type="range"
                        min="0"
                        max="100000"
                        step="500"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                        className="w-full cursor-pointer h-3 accent-blue-600"
                    />

                    <div className="flex justify-between text-base font-semibold">
                        <span>₹0</span>
                        <span>₹{maxPrice.toLocaleString("en-IN")}</span>
                    </div>

                </div>

                {/* Categories */}
                <div className="flex flex-col" aria-label="categories-container">

                    <h2 className="text-[20px] font-medium">
                        Categories
                    </h2>

                    {categories.map((category) => (
                        <button
                            key={category.name}
                            onClick={() => setActiveCategory(category.name)}
                            className={`
                                flex items-center gap-1
                                text-[15px]
                                [&_svg]:w-[15px] [&_svg]:h-[15px]
                                cursor-pointer p-2 rounded-md

                                ${activeCategory === category.name
                                    ? "bg-blue-100 text-blue-600 [&_svg]:stroke-blue-600 [&_svg]:fill-blue-600"
                                    : ""
                                }
                            `}
                        >
                            {category.icon}
                            {category.name}
                        </button>
                    ))}

                </div>

                {/* Brand Filter */}
                <div
                    aria-label="brand-container"
                    className="flex flex-col gap-2"
                >

                    <h2 className="text-[20px] font-medium">
                        Brand
                    </h2>

                    {["TechPro", "Urban Lite", "Home & Co", "SportMax", "Other"].map((brand) => (
                        <label
                            key={brand}
                            className="flex items-center text-[17px] cursor-pointer"
                        >
                            <input type="radio" name="brand" value={brand} />
                            {brand}
                        </label>
                    ))}

                </div>

                {/* Rating Filter */}
                <div
                    aria-label="rating-container"
                    className="flex flex-col gap-2"
                >

                    <h2 className="text-[20px] font-medium">
                        Rating
                    </h2>

                    {[5, 4, 3, 2, 1].map((rating) => (

                        <label
                            key={rating}
                            className="flex items-center gap-2 cursor-pointer"
                        >

                            <input
                                type="radio"
                                name="rating"
                                value={rating}
                                checked={minRating === rating}
                                onChange={() => setMinRating(rating)}
                                className="accent-amber-500"
                            />

                            <span className="flex items-center" aria-hidden="true">
                                {Array.from({ length: 5 }, (_, index) => (
                                    <span
                                        key={index}
                                        className={
                                            index < rating
                                                ? "text-amber-400"
                                                : "text-gray-300"
                                        }
                                    >
                                        ★
                                    </span>
                                ))}
                            </span>

                            <span className="text-sm text-gray-700">
                                and up
                            </span>

                        </label>

                    ))}

                </div>

            </div>

        </aside>
    );
}