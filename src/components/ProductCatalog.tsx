import Home from "./Home"
import Shop from "./Shop"
export default function ProductCatalog()
{
    
    return (
        <main className="absolute top-[9%] w-full h-[88%] overflow-y-auto p-6 scrollbar-none">
            <Home/>
            <Shop/>
        </main>
    )
}