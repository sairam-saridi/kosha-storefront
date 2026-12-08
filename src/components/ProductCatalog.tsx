import Home from "./Home"
import Shop from "./Shop"
import type { Product } from "../data/products"

interface ProductCatalogProps {
    addToCart: (product: Product) => void;
}

export default function ProductCatalog({ addToCart }: ProductCatalogProps)
{
    
    return (
        <main className="absolute top-[9%] w-full h-[88%] overflow-y-auto p-6 scrollbar-none">
            <Home/>
            <Shop addToCart={addToCart} />
        </main>
    )
}