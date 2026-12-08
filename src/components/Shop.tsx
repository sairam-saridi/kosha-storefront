import SidePanel from "./SidePanel";
import SortBy from "./SortBy";
import products, {type Product } from "../data/products.ts";
import ViewDetails from "./ViewDeatils";
import { useState } from "react";

interface ShopProps {
    addToCart: (product: Product) => void;
}

export default function Shop({ addToCart }: ShopProps) {

    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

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
                     {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white p-4 rounded-lg shadow-md"
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-60 object-contain mb-2"
                                loading="lazy"
                            />

                            <h3
                                className="text-lg font-semibold w-full truncate h-8"
                                title={product.name}
                            >
                                {product.name}
                            </h3>

                            <div className="mb-2 flex items-center gap-1">
                                <div className="flex">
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

                                <span className="text-sm text-gray-700">
                                    {product.rating}
                                </span>
                            </div>

                            <p className="text-xl font-bold mb-1">
                                ₹{product.price.toLocaleString("en-IN")}
                            </p>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => addToCart(product)}
                                    className="mt-2 w-full bg-blue-600 text-white
                                        py-2 rounded hover:bg-blue-700
                                        transition cursor-pointer"
                                >
                                    Add to Cart
                                </button>

                                <button onClick={() => setSelectedProduct(product)} className="mt-2 w-full bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300 transition cursor-pointer">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {selectedProduct && (<ViewDetails  product={selectedProduct} onClose={() => setSelectedProduct(null)} />)}
        </section>
    );
}