import homeBanner from "../assets/homeBanner.png";
export default function Home()
{
    return (
      <section id="home" aria-label="home-banner"className="relative mb-20">
        <img src = {homeBanner} alt="home-bannner" className="block w-full"/>
        <button aria-label="shop-now-btn"
            className="absolute cursor-pointer z-10 left-[5%] top-[70%]
            border-0 w-60 h-17 text-white text-2xl font-semibold
            px-12 py-[18px] rounded-full
            bg-[#0645e8]
            hover:bg-[#0035bd]
            hover:scale-105
            transition-all duration-300 ease-in-out
            shadow-lg hover:shadow-xl">
            Shop Now &gt;
        </button>
      </section>
    )
}