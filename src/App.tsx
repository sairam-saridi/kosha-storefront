import { useState } from "react";
import Header from "./components/Header";
import ProductCatalog from "./components/ProductCatalog";
import Cart from "./components/Cart";
import type { CartItem } from "./components/Cart";
import type { Product } from "./data/products";

export default function App() {

    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [showCart, setShowCart] = useState(false);

    // Add product to cart
    const addToCart = (product: Product) => {

        setCartItems((prev) => {

            const existingProduct = prev.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prev, { ...product, quantity: 1 }];
        });
    };

    // Increase quantity
    const increaseQuantity = (id: number) => {

        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    // Decrease quantity
    const decreaseQuantity = (id: number) => {

        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        quantity: Math.max(1, item.quantity - 1)
                    }
                    : item
            )
        );
    };

    // Remove product
    const removeFromCart = (id: number) => {

        setCartItems((prev) =>
            prev.filter((item) => item.id !== id)
        );
    };

    // Total number of products
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <>
            <Header
                onOpenCart={() => setShowCart(true)}
                cartCount={cartCount}
            />

            <ProductCatalog addToCart={addToCart} />

            {showCart && (
                <Cart
                    cartItems={cartItems}
                    onClose={() => setShowCart(false)}
                    increaseQuantity={increaseQuantity}
                    decreaseQuantity={decreaseQuantity}
                    removeFromCart={removeFromCart}
                />
            )}
        </>
    );
}