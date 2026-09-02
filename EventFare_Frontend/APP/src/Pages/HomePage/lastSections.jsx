import { useMemo, useState } from "react";
import { ArrowUpRight, Music2, Smile, Globe2, Gamepad2, Trophy, Theater, Wrench, Palette, Grid2X2 } from "lucide-react";
import { useHomePage } from "./HomePageContext";
import { useNavigate } from "react-router-dom";

const ExploreEventsSection = () => {
  const { homeData } = useHomePage();
  const navigate = useNavigate();
  const exploreData = homeData?.exploreEvents;
  const [activeCategory, setActiveCategory] = useState("musicStudio");
  const [activeIndex, setActiveIndex] = useState(0);
  const categoryItems = exploreData?.categories?.[activeCategory]?.items ?? exploreData?.featuredItems ?? [];
  const visibleItems = useMemo(() => categoryItems.slice(0, 3), [categoryItems]);
  if (!exploreData) return null;
  const iconMap = { music: Music2, smile: Smile, globe: Globe2, gamepad: Gamepad2, trophy: Trophy, theatre: Theater, tools: Wrench, palette: Palette, grid: Grid2X2 };
  const backgroundCurve = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 500'%3E%3Cpath d='M120 390 C300 500 570 80 820 140' fill='none' stroke='%23d91f26' stroke-width='18' stroke-linecap='round'/%3E%3Cpath d='M135 405 C315 515 590 100 835 150' fill='none' stroke='%237d1115' stroke-width='7' stroke-linecap='round' opacity='.75'/%3E%3C/svg%3E";
  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };
  const handleCardClick = (item) => {
    if (item?.path) navigate(item.path);
  };
  return (
    <section className="w-[100vw] overflow-hidden bg-black px-[3vw] py-[5vw] text-white">
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="grid w-full grid-cols-[34%_66%] gap-[2vw]">
          <div className="relative flex min-h-[28vw] flex-col overflow-hidden pr-[2vw]">
            <p className="relative z-20 mt-[1vw] text-[0.62vw] font-semibold uppercase tracking-[0.35vw] text-red-500">{exploreData.eyebrow}</p>
            <div className="relative z-10 mt-[3vw]">
              <img src={backgroundCurve} alt="" aria-hidden="true" className="pointer-events-none absolute left-[0.5vw] top-[-1.5vw] z-0 h-[17vw] w-[31vw] object-contain opacity-95" />
              <div className="relative z-10">
                <h2 className="text-[5vw] font-bold leading-[0.84] tracking-[-0.16vw] text-white">{exploreData.title}</h2>
                <h3 className="mt-[0.2vw] font-serif text-[5.2vw] italic leading-[0.88] tracking-[-0.08vw] text-white">{exploreData.subtitle}</h3>
              </div>
            </div>
            <div className="relative z-20 mt-[4vw] flex items-center justify-between">
              <div>
                <p className="max-w-[19vw] text-[0.95vw] leading-[1.55] text-white">{exploreData.description}</p>
                <div className="mt-[3vw] flex items-center gap-[0.7vw]">
                  <div className="flex items-center">
                    {exploreData.moreCategoriesImages?.slice(0, 4).map((image, index) => (
                      <img key={`${image}-${index}`} src={image} alt="" className={`${index > 0 ? "-ml-[0.65vw]" : ""} h-[2.2vw] w-[2.2vw] rounded-full border-2 border-black object-cover`} />
                    ))}
                  </div>
                  <span className="text-[0.62vw] text-white/70">{exploreData.moreCategoriesText}</span>
                </div>
              </div>
                <button type="button" onClick={() => exploreData?.action?.path && navigate(exploreData.action.path)} aria-label={exploreData.action?.label || "Explore all events"} className="relative mr-[0.2vw] mt-[2vw] flex h-[5.5vw] w-[5.5vw] shrink-0 items-center justify-center rounded-[10vw] bg-red-600 text-white transition duration-300 hover:scale-105 hover:bg-red-700 mb-8">
  <svg viewBox="0 0 200 200" className="pointer-events-none absolute inset-[-1.15vw] h-[7.8vw] w-[7.8vw] overflow-visible">
    <defs>
      <path id="topCircleText" d="M 100 100 m -78 0 a 78 78 0 1 1 156 0" fill="none" />
      <path id="bottomCircleText" d="M 100 100 m 78 0 a 78 78 0 1 1 -156 0" fill="none" />
    </defs>
    <text fill="white" fontSize="11" fontWeight="500" letterSpacing="3">
      <textPath href="#topCircleText" startOffset="5%">CHOOSE YOUR VIBE • CHOOSE YOUR VIBE •</textPath>
    </text>
    <text fill="white" fontSize="11" fontWeight="500" letterSpacing="3">
      <textPath href="#bottomCircleText" startOffset="5%">CHOOSE YOUR VIBE • CHOOSE YOUR VIBE •</textPath>
    </text>
  </svg>
  <ArrowUpRight size={32} strokeWidth={1.5} />
</button>
                <ArrowUpRight size={32} strokeWidth={1.5} />
            </div>
          </div>
          <div className="relative min-w-0">
            <div className="flex h-full w-full gap-[0.9vw] overflow-hidden">
              {visibleItems.map((item, index) => (
                <button key={item.id} type="button" onClick={() => { setActiveIndex(index); handleCardClick(item); }} className={`group relative h-[28vw] min-w-0 flex-1 overflow-hidden rounded-none text-left transition-all duration-500 ${index === activeIndex ? "flex-[1.05]" : "flex-1"}`}>
                  <img src={item.imageUrl} alt={item.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute left-[0.8vw] top-[0.7vw] text-[3.8vw] font-bold leading-none tracking-[-0.15vw] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.65)]">{item.number || String(index + 1).padStart(2, "0")}</div>
                  <div className="absolute inset-x-0 bottom-0 p-[1vw]">
                    <p className="text-[0.7vw] font-semibold text-white">{item.subtitle}</p>
                    <h3 className="mt-[0.25vw] text-[0.95vw] font-bold text-white">{item.title}</h3>
                    <p className="mt-[0.2vw] text-[0.55vw] text-white/60">{item.countText}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-[5vw] flex w-full items-center justify-center">
          <div className="flex items-center">
            {exploreData.categoryNavigation?.map((category, index) => {
              const Icon = iconMap[category.icon] || Grid2X2;
              const isActive = activeCategory === category.key;
              return (
                <button key={category.key} type="button" onClick={() => handleCategoryClick(category.key)} aria-label={category.label} className={`group flex h-[4.5vw] w-[5vw] items-center justify-center border-l border-white/10 transition ${index === exploreData.categoryNavigation.length - 1 ? "border-r" : ""} ${isActive ? "text-red-500" : "text-white/80 hover:text-white"}`}>
                  <Icon size={22} strokeWidth={isActive ? 2 : 1.5} />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExploreEventsSection;