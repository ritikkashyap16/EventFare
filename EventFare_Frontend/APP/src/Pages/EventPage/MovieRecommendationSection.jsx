import { useContext, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Clock3, Star } from "./EventIcons.js";
import { EventContext } from "./EventPageProvider.jsx";

function formatCount(count = 0) {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return String(count);
}
function StarRating({ value = 0 }) {
  const rating = Math.max(0, Math.min(5, Number(value) || 0));
  return <span className="flex gap-0.5">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={11} className={i < Math.round(rating) ? "fill-red-600 text-red-600" : "text-gray-600"} />)}</span>;
}
export default function MovieRecommendationSection() {
  const { eventData } = useContext(EventContext);
  const movies = eventData?.mustWatchEvents ?? [];
  const scrollRef = useRef(null);
  const [active, setActive] = useState(0);
  const scroll = (direction) => {
    const element = scrollRef.current;
    if (!element) return;
    const card = element.querySelector("[data-movie-card]");
    const step = card ? card.getBoundingClientRect().width + 16 : 230;
    const max = Math.max(0, element.scrollWidth - element.clientWidth);
    const target = Math.max(0, Math.min(max, element.scrollLeft + direction * step));
    element.scrollTo({ left: target, behavior: "smooth" });
    setActive(Math.round(target / step));
  };
  return (
    <section className="bg-[#03040b] py-12 text-white sm:py-16">
      <div className="mx-auto w-[86%] max-w-[1440px]">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold sm:text-3xl">Must Watch</h2>
          <div className="flex items-center gap-3 rounded-lg border border-[#25252d] bg-[#141418] p-2">
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous movies" className="flex h-9 w-9 items-center justify-center rounded-md bg-[#25252a] hover:bg-[#35353a]"><ChevronLeft size={18} /></button>
            <div className="hidden gap-1 sm:flex">{[0, 1, 2, 3].map(i => <span key={i} className={`h-1 rounded-full ${active % 4 === i ? "w-5 bg-red-600" : "w-3 bg-[#55555a]"}`} />)}</div>
            <button type="button" onClick={() => scroll(1)} aria-label="Next movies" className="flex h-9 w-9 items-center justify-center rounded-md bg-[#25252a] hover:bg-[#35353a]"><ChevronRight size={18} /></button>
          </div>
        </div>
        <div ref={scrollRef} className="flex snap-x gap-4 overflow-x-auto pb-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {movies.map((movie) => (
            <div key={movie.id} data-movie-card className="w-[190px] shrink-0 snap-start overflow-hidden rounded-lg border border-[#292932] bg-[#17171d] p-2 sm:w-[220px]">
              <img src={movie.image} alt={movie.name} className="h-[245px] w-full rounded-md object-cover sm:h-[285px]" />
              <div className="mt-2 flex items-center justify-between gap-1">
                <span className="flex items-center gap-1 whitespace-nowrap rounded-full bg-[#26262b] px-2 py-1 text-[10px] text-gray-300"><Clock3 size={11} />{movie.duration}</span>
                <span className="flex items-center gap-1 rounded-full bg-[#26262b] px-1.5 py-1"><StarRating value={movie.rating} /><span className="text-[9px] text-gray-400">{formatCount(movie.totalRatings)}</span></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

