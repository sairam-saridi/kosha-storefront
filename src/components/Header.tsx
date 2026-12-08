import { useState } from "react";
import { icons } from "../icons";

interface HeaderProps {
    onOpenCart: () => void;
    cartCount: number;
}

export default function Header({ onOpenCart, cartCount }: HeaderProps) {

    const [activeNav,setActiveNav] = useState("home");

    const navItems = [
        { name: "Home", id: "home", color: "border-red-500", hover: "hover:bg-red-500" },
        { name: "Shop", id: "shop", color: "border-green-500", hover: "hover:bg-green-500" },
        { name: "Deals", id: "deals", color: "border-blue-500", hover: "hover:bg-blue-500" },
        { name: "New Arrivals", id: "new-arrivals", color: "border-yellow-500", hover: "hover:bg-yellow-500" },
        { name: "Contact", id: "contact", color: "border-violet-500", hover: "hover:bg-violet-500" },
        ];

    const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
    };

    return (
        <header className="bg-white fixed top-0 left-0 z-50 w-full h-[8%] flex items-center justify-between px-10 shadow-[0_4px_10px_rgba(0,0,0,0.15)]">
            <div arai-label="logo-section" className="flex items-end gap-0">
                 <img
                src="/logo.png"
                alt="kosha logo"
                className="w-18 h-18 object-contain shrink-0 ml-0 mb-2 ml-15 drop-shadow-[3px_5px_5px_rgba(0,0,0,0.35)] hover:scale-130 transition-transform duration-300 cursor-pointer"
            />
                <p className="text-[40px] font-medium mt-4 absolute ml-30  [text-shadow:0px_6px_4px_rgba(0,0,0,0.4)]">osha</p>
            </div>

            <nav className="flex items-center justify-center gap-0 ml-40 whitespace-nowrap text-[24px] w-150 h-full">
               {navItems.map((item) => (
                    <button
                        key={item.id}
                        className={`h-full flex items-center px-4 cursor-pointer
                        ${item.hover} hover:text-white transition-colors duration-200`}
                        onClick={() => {
                        setActiveNav(item.id);
                        scrollToSection(item.id);
                        }}
                    >
                        <span
                        className={`border-b-[5px] pb-1 ${
                            activeNav === item.id
                            ? item.color
                            : "border-transparent"
                        }`}
                        >
                        {item.name}
                        </span>
                    </button>
                    ))}
            </nav>
            <form
                className="flex  justifiy-center items-center shrink p-4 w-[410px] h-12 rounded-full gap-2 bg-gray-100 hover:border hover:bordr-gray-100"
                onSubmit={(e) => e.preventDefault()}
            >
                <button type="submit" aria-label="Search products" className="[&>svg]:w-8 [&>svg]:h-8">
                    {icons.search}
                </button>

                <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full text-3xl border-none outline-none placeholder:text-2xl"
                />
            </form>
            
            <div className="mr-30 shrink-0 w-30 h-10 flex items-center justify-center text-2xl">
                <button
                    onClick={onOpenCart}
                    className="relative flex items-center gap-0
                        [&>svg]:w-10 [&>svg]:h-10 cursor-pointer
                        hover:drop-shadow-[2px_3px_3px_rgba(0,0,0,0.2)]"
                >
                    {icons.cart}
                    Cart

                    {cartCount > 0 && (
                        <span className="absolute -top-2 -right-4
                            min-w-6 h-6 px-1 rounded-full
                            bg-red-500 text-white text-sm
                            font-semibold flex items-center justify-center"
                        >
                            {cartCount}
                        </span>
                    )}

                </button>
            </div>
            <div className="shrink-0 w-45 h-15 mr-10 text-xl flex items-center justify-center [&>svg]:rounded-full [&>svg]:bg-green-100 [&>svg]:w-10   [&>svg]:h-10 cursor-pointer [&>svg]:hover:border [&>svg]:hover:bordr-gray-100">
                {icons.person}
                <p>My Account</p>
            </div>

        </header>
    );
}
