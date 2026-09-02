import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { useState } from "react";
import { useHomePage } from "./HomePageContext";

const HeroSection = () => {
  const { homeData } = useHomePage();
  const movieItems = homeData?.movieSelection?.items ?? [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentItem = movieItems[currentIndex] ?? null;

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      if (prev === null || prev === movieItems.length - 1) return 0;
      return prev + 1;
    });
  };

  const previousSlide = () => {
    setCurrentIndex((prev) => {
      if (prev === null || prev === 0) return movieItems.length - 1;
      return prev - 1;
    });
  };

  const handlePosterClick = (index) => {
    setCurrentIndex(index);
  };

  const displayItem = currentIndex === null ? movieItems[0] : currentItem;

  if (!movieItems.length || !displayItem) return null;

  return (
    <section className="relative h-[120vh] w-[100vw] overflow-hidden bg-black p-5">
      <div className="absolute inset-0">
        <img src={displayItem.imageUrl} alt={displayItem.title} className="h-full w-full object-cover object-center transition-all duration-700 ease-in-out" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent" />
      </div>

      <div className="absolute inset-0 z-10 mb-[43vh] flex items-center px-[8vw]">
        <div className="w-[32vw]">
          <h1 className="text-[2.9vw] font-bold leading-[1.04] tracking-tight text-white">
            {displayItem.title}
            {displayItem.subtitle && (
              <>
                <br />
                {displayItem.subtitle}
              </>
            )}
          </h1>

          <div className="mt-[1.2vw] flex flex-wrap items-center gap-x-[0.7vw] text-[0.71vw] text-white/75">
            <span className="rounded bg-yellow-400 px-[0.35vw] py-[0.15vw] text-[0.52vw] font-bold text-black">IMDb</span>
            <span className="font-semibold text-white">{displayItem.imdbRating}</span>
            <span className="text-white/45">({displayItem.voteCount})</span>
            <span className="text-white/35">•</span>
            <span>{displayItem.year}</span>
            <span className="text-white/35">•</span>
            <span>{displayItem.duration}</span>
            <span className="text-white/35">•</span>
            <span>{displayItem.genre}</span>
          </div>

          <p className="mt-[1.1vw] w-[31vw] text-[0.71vw] leading-[1.65] text-white/70">
            {displayItem.description}
            <button type="button" className="ml-[0.55vw] text-red-500 underline underline-offset-2 hover:text-red-400">See more</button>
          </p>

          <div className="mt-[1.5vw] flex items-center gap-[0.8vw]">
            <button type="button" className="rounded-lg border border-white/30 bg-white/5 px-[1.2vw] py-[0.65vw] text-[0.66vw] font-medium text-white backdrop-blur-md transition hover:bg-white/10">Watch trailer</button>
            <button type="button" className="flex items-center gap-[0.45vw] rounded-lg bg-red-600 px-[1.2vw] py-[0.65vw] text-[0.66vw] font-medium text-white transition hover:bg-red-700">
              <Play size={14} fill="currentColor" />
              Watch now
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 z-30 w-[100vw]">
        <div className="w-[100vw]">
          <div className="mb-[3vw] flex items-center gap-[0.7vw] px-[5vw] ml-[3vw]">
            <button type="button" onClick={previousSlide} aria-label="Previous movie" className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-md border border-white/30 bg-black/60 text-white backdrop-blur-md transition hover:border-white/60 hover:bg-white/10">
              <ArrowLeft size={18} strokeWidth={1.5} />
            </button>
            <button type="button" onClick={nextSlide} aria-label="Next movie" className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-md border border-white/30 bg-black/60 text-white backdrop-blur-md transition hover:border-white/60 hover:bg-white/10">
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>

          <div className="w-[120vw] overflow-x-auto overflow-y-visible scrollbar-none scroll-smooth">
            <div className="flex w-max items-end gap-[1vw] pb-[3vw]">
              {movieItems.map((item, index) => {
                const isSelected = currentIndex !== null && index === currentIndex;

                return (
                  <div key={item.id} className="group relative h-[225px] w-[145px] shrink-0">
                    <button type="button" onClick={() => handlePosterClick(index)} aria-label={`Select ${item.title}`} className={`absolute bottom-0 left-1/2 -translate-x-1/2 overflow-hidden rounded-lg transition-all duration-500 ease-out ${isSelected ? "z-30 h-[225px] w-[145px] shadow-[0_10px_45px_rgba(0,0,0,0.8)]" : "z-10 h-[185px] w-[118px]"} group-hover:z-40 group-hover:h-[225px] group-hover:w-[145px] group-hover:shadow-[0_10px_45px_rgba(0,0,0,0.8)]`}>
                      <img src={item.posterUrl || item.imageUrl} alt={item.title} className={`h-full w-full object-cover transition-all duration-500 ${isSelected ? "brightness-100 saturate-100" : "brightness-[0.5] saturate-[0.7]"} group-hover:brightness-100 group-hover:saturate-100`} />
                      <div className={`absolute inset-0 transition-opacity duration-500 ${isSelected ? "bg-transparent opacity-0" : "bg-black/20 opacity-100"} group-hover:opacity-0`} />
                      <div className={`absolute inset-0 rounded-lg transition-all duration-500 ${isSelected ? "ring-2 ring-white/70" : "ring-0 ring-transparent"} group-hover:ring-2 group-hover:ring-white/70`} />
                      <div className={`absolute inset-x-0 bottom-0 h-[75px] bg-gradient-to-t from-black/90 to-transparent transition-opacity duration-500 ${isSelected ? "opacity-100" : "opacity-0"} group-hover:opacity-100`} />
                      <div className={`absolute bottom-[9px] left-[9px] right-[9px] truncate text-left text-[0.62vw] font-medium transition-all duration-300 ${isSelected ? "text-white" : "text-white/50"} group-hover:text-white`}>{item.title}</div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;