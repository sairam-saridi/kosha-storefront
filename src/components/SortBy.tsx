import { useState } from "react"

export default function SortBy()
{
     const [sortBy, setSortBy] = useState("popular");

    const sortOptions = [
        { label: "Most Popular", value: "popular" },
        { label: "Newest Arrivals", value: "newest" },
        { label: "Price: Low to High", value: "price-low" },
        { label: "Price: High to Low", value: "price-high" },
        { label: "Customer Rating", value: "rating" },
        { label: "Discount: High to Low", value: "discount" },
        { label: "Name: A to Z", value: "name-asc" },
        { label: "Name: Z to A", value: "name-desc" },
    ];

    return (
         <div className="w-[350px] h-[50px] flex items-center justify-end gap-2 ">
                <label className="text-xl font-normal">Sort By:</label>

                <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border w-55 h-15 font-medium border-gray-200 rounded-lg px-4 py-2 cursor-pointer outline-none"
                >
                    {sortOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>
    )
}