import { icons } from "../icons.tsx";
import type { Product } from "../data/products.ts";

export interface CartItem extends Product {
    quantity: number;
}

interface CartProps {
    cartItems: CartItem[];
    onClose: () => void;
    increaseQuantity: (id: number) => void;
    decreaseQuantity: (id: number) => void;
    removeFromCart: (id: number) => void;
}

export default function Cart({
    cartItems,
    onClose,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
}: CartProps) {

    const totalQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div
            onClick={onClose}
            aria-label="cart-container"
            className="fixed inset-0 z-100
                bg-[rgba(60,40,55,0.35)] backdrop-blur-sm
                flex justify-center items-center p-5"
        >
            <section
                aria-label="cart-section"
                role="dialog"
                aria-modal="true"
                onClick={(event) => event.stopPropagation()}
                className="relative w-full max-w-[93vw]
                    h-full max-h-[85vh] overflow-y-auto
                    rounded-lg
                    shadow-[0_15px_45px_rgba(80,40,65,0.15)]
                    animate-[modalAppear_0.2s_ease]
                    bg-gray-300 flex gap-4 p-8"
            >

                {/* Shopping Cart */}
                <div
                    aria-label="shopping-cart"
                    className="bg-white w-[75%] p-8 rounded-xl
                        overflow-y-auto scrollbar-thin
                        scrollbar-thumb-gray-400
                        scrollbar-track-gray-200
                        shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
                >

                    {/* Cart Heading */}
                    <div className="flex justify-between items-center mb-4">

                        <h1 className="text-[45px] font-medium">
                            Shopping Cart
                        </h1>

                        <button
                            onClick={onClose}
                            aria-label="Close cart"
                            className="w-13 h-13 rounded-full
                                text-3xl text-black hover:bg-gray-200
                                transition-colors duration-200
                                flex items-center justify-center
                                cursor-pointer"
                        >
                            ×
                        </button>

                    </div>

                    <hr className="border-gray-200 shadow-lg mb-8" />

                    {/* Empty Cart */}
                    {cartItems.length === 0 && (
                        <div className="flex flex-col items-center
                            justify-center gap-4 py-20"
                        >
                            <span className="[&>svg]:w-24 [&>svg]:h-24">
                                {icons.cart}
                            </span>

                            <h2 className="text-3xl font-semibold">
                                Your next favorite thing is just a click away.
                            </h2>

                            <p className="text-gray-500 text-lg">
                                Your cart is waiting for a little happiness. Let's find something you love!
                            </p>

                            <button
                                onClick={onClose}
                                className="bg-blue-600 text-white
                                    px-8 py-3 rounded-full
                                    hover:bg-blue-700 cursor-pointer"
                            >
                                CONTINUE EXPLORING
                            </button>
                        </div>
                    )}

                    {/* Cart Products */}
                    {cartItems.map((item) => (

                        <section
                            key={item.id}
                            className="flex gap-4 w-full min-h-58
                                border-b-[3px] border-gray-200
                                pb-4 mb-10"
                        >

                            {/* Product Image */}
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-[20%] h-55 object-contain"
                            />

                            {/* Product Details */}
                            <section className="w-[80%] flex flex-col
                                gap-2 justify-between"
                            >

                                <h3 className="w-full text-2xl font-normal">
                                    {item.name}
                                </h3>

                                {/* Product Rating */}
                                <div className="flex items-center gap-2">

                                    <div className="flex text-3xl">

                                        {Array.from(
                                            { length: 5 },
                                            (_, index) => (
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
                                            )
                                        )}

                                    </div>

                                    <span className="text-2xl text-gray-700">
                                        {item.rating}
                                    </span>

                                </div>

                                {/* Product Price */}
                                <p className="text-xl font-bold">
                                    ₹{item.price.toLocaleString("en-IN")}
                                </p>

                                {/* Quantity Controller */}
                                <div className="w-[130px] h-[40px]
                                    rounded-full border-[3px]
                                    border-[#F4D21F] bg-white
                                    flex items-center justify-between px-3"
                                >

                                    <button
                                        onClick={() =>
                                            decreaseQuantity(item.id)
                                        }
                                        disabled={item.quantity === 1}
                                        aria-label="Decrease quantity"
                                        className="text-2xl font-semibold
                                            text-black leading-none
                                            cursor-pointer
                                            disabled:opacity-40
                                            disabled:cursor-not-allowed"
                                    >
                                        −
                                    </button>

                                    <span className="text-lg font-semibold text-black">
                                        {item.quantity}
                                    </span>

                                    <button
                                        onClick={() =>
                                            increaseQuantity(item.id)
                                        }
                                        aria-label="Increase quantity"
                                        className="text-2xl font-semibold
                                            text-black leading-none
                                            cursor-pointer"
                                    >
                                        +
                                    </button>

                                </div>

                                {/* Remove Button */}
                                <button
                                    onClick={() =>
                                        removeFromCart(item.id)
                                    }
                                    className="w-30 h-10 flex
                                        justify-center items-center
                                        hover:bg-blue-100 gap-1
                                        text-blue-500 font-semibold
                                        cursor-pointer [&_svg]:stroke-current"
                                >
                                    {icons.delete}
                                    Remove
                                </button>

                            </section>

                        </section>

                    ))}

                </div>

                {/* Subtotal Section */}
                <div
                    aria-label="sub-total"
                    className="flex flex-col bg-white
                        w-[25%] h-fit p-4 gap-4 rounded-xl
                        shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
                >

                    <h2 className="text-2xl mt-4 mb-4">
                        Subtotal ({totalQuantity} items):

                        <span className="font-bold">
                            {" "}₹{subtotal.toLocaleString("en-IN", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}
                        </span>
                    </h2>

                    <button
                        disabled={cartItems.length === 0}
                        className="bg-yellow-400 text-xl text-black
                            hover:bg-yellow-500 py-2 px-4
                            rounded-3xl cursor-pointer
                            disabled:opacity-50
                            disabled:cursor-not-allowed"
                    >
                        Proceed to Buy
                    </button>

                </div>

            </section>

        </div>
    );
}