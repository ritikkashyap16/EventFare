import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { useHomePage } from "./HomePageContext";

const HeroSection = () => {
  const navigate = useNavigate();
  const { homeData } = useHomePage();
  const movieItems = homeData?.movieSelection?.items ?? [];
  const total = movieItems.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const stripRef = useRef(null);

  const displayItem = movieItems[currentIndex] ?? movieItems[0] ?? null;

  const select = (index) => {
    setCurrentIndex(index);
    setExpanded(false);
  };
  const nextSlide = () => select((currentIndex + 1) % total);
  const previousSlide = () => select((currentIndex - 1 + total) % total);

  // Keep the selected poster centred inside the strip (scrolls the strip only, never the page)
  useEffect(() => {
    const strip = stripRef.current;
    const poster = strip?.children[currentIndex];
    if (!strip || !poster) return;
    strip.scrollTo({
      left: poster.offsetLeft - (strip.clientWidth - poster.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [currentIndex]);

  if (!displayItem) return null;

  const hasLongText = (displayItem.description ?? "").length > 180;

  return (
    <section className="relative flex min-h-[max(100vh,780px)] w-full flex-col overflow-hidden bg-black text-white">
     
      <div className="absolute inset-0">
        {movieItems.map((item, index) => (
          <img
            key={item.id}
            src={item.imageUrl}
            alt=""
            aria-hidden="true"
            loading={index === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 motion-reduce:transition-none ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-1 items-center px-6 pb-10 pt-24 md:px-[8vw]">
        <div className="w-full max-w-[34rem] md:w-[34vw]">
          <h2 className="text-[clamp(2.25rem,4.2vw,5rem)] font-bold leading-[1.05] tracking-tight">
            {displayItem.title}
            {displayItem.subtitle && (
              <>
                <br />
                {displayItem.subtitle}
              </>
            )}
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(0.75rem,0.9vw,1rem)] text-white/75">
            <span className="rounded bg-yellow-400 px-1.5 py-0.5 text-[0.65rem] font-bold leading-none text-black">
              IMDb
            </span>
            <span className="font-semibold text-white">{displayItem.imdbRating}</span>
            <span className="text-white/45">({displayItem.voteCount})</span>
            <span className="text-white/35">•</span>
            <span>{displayItem.year}</span>
            <span className="text-white/35">•</span>
            <span>{displayItem.duration}</span>
            <span className="text-white/35">•</span>
            <span>{displayItem.genre}</span>
          </div>

          <p
            className={`mt-4 text-[clamp(0.8rem,0.95vw,1.05rem)] leading-[1.65] text-white/70 ${
              expanded ? "" : "line-clamp-4"
            }`}
          >
            {displayItem.description}
          </p>
          {hasLongText && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="mt-1 cursor-pointer border-0 bg-transparent p-0 text-sm text-red-500 underline underline-offset-2 hover:text-red-400"
            >
              {expanded ? "See less" : "See more"}
            </button>
          )}

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              disabled={!displayItem.trailerUrl}
              onClick={() => window.open(displayItem.trailerUrl, "_blank", "noopener,noreferrer")}
              className="cursor-pointer rounded-lg border border-white/30 bg-white/5 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Watch trailer
            </button>
            <button
              type="button"
              onClick={() => navigate(`/movies/${displayItem.id}`)}
              className="flex cursor-pointer items-center gap-2 rounded-lg border-0 bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
            >
              <Play size={14} fill="currentColor" />
              Watch now
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-30 w-full">
        <div className="mb-8 ml-6 flex w-fit items-center gap-3 rounded-xl border border-white/10 bg-black/60 p-2.5 backdrop-blur-md md:ml-[8vw]">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous movie"
            className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-lg border-0 bg-white/10 text-white transition hover:bg-white/20"
          >
            <ArrowLeft size={18} strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next movie"
            className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-lg border-0 bg-white/10 text-white transition hover:bg-white/20"
          >
            <ArrowRight size={18} strokeWidth={1.6} />
          </button>
        </div>

        <div
          ref={stripRef}
          className="relative flex w-full items-end gap-[1vw] overflow-x-auto px-6 pb-12 pt-4 [scrollbar-width:none] md:px-[8vw] [&::-webkit-scrollbar]:hidden"
        >
          {movieItems.map((item, index) => {
            const isSelected = index === currentIndex;

            return (
              <div key={item.id} className="group relative h-[225px] w-[145px] shrink-0">
                <button
                  type="button"
                  onClick={() => select(index)}
                  aria-label={`Select ${item.title}`}
                  aria-current={isSelected}
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 cursor-pointer overflow-hidden rounded-lg border-0 bg-transparent p-0 transition-all duration-500 ease-out motion-reduce:transition-none group-hover:z-40 group-hover:h-[225px] group-hover:w-[145px] group-hover:shadow-[0_10px_45px_rgba(0,0,0,0.8)] ${
                    isSelected
                      ? "z-30 h-[225px] w-[145px] shadow-[0_10px_45px_rgba(0,0,0,0.8)]"
                      : "z-10 h-[185px] w-[118px]"
                  }`}
                >
                  <img
                    src={item.posterUrl || item.imageUrl}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full object-cover transition-all duration-500 group-hover:brightness-100 group-hover:saturate-100 ${
                      isSelected ? "brightness-100 saturate-100" : "brightness-50 saturate-[0.7]"
                    }`}
                  />
                  <div
                    className={`absolute inset-0 rounded-lg transition-all duration-500 group-hover:ring-2 group-hover:ring-white/70 ${
                      isSelected ? "ring-2 ring-white/70" : "ring-0 ring-transparent"
                    }`}
                  />
                  <div
                    className={`absolute inset-x-0 bottom-0 h-[75px] bg-gradient-to-t from-black/90 to-transparent transition-opacity duration-500 group-hover:opacity-100 ${
                      isSelected ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <div
                    className={`absolute inset-x-2 bottom-2 truncate text-left text-xs font-medium transition-colors duration-300 group-hover:text-white ${
                      isSelected ? "text-white" : "text-white/50"
                    }`}
                  >
                    {item.title}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;