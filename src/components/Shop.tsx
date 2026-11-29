import SidePanel from "./SidePanel";
import SortBy from "./SortBy";
export default function Shop()
{
    return (
        <section aria-label="shop-section" id="shop" className="bg-gray-100 ">
            <header className="flex w-full justify-between px-16 pt-4 pb-2">
                <span className="text-3xl">Shop</span> 
                <SortBy/>
            </header>
            <SidePanel/>
        </section>
    )
}