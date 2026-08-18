import { useContext, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
  Star,
} from "./EventIcons.js";
import { EventContext } from "./EventPageProvider.jsx";

function StarRating({ value = 0, count = 5 }) {
  const safeValue = Math.max(0, Math.min(count, Number(value) || 0));

  return (
    <div className="flex items-center gap-0.2">
      {Array.from({ length: count }, (_, index) => (
        <Star
          key={index}
          size={13}
          className={
            index < safeValue
              ? "fill-red-700 text-red-700"
              : "fill-transparent text-gray-500"
          }
        />
      ))}
    </div>
  );
}

export default function MovieRecommendationSection() {
  const { eventData } = useContext(EventContext);

  const movies = eventData.mustWatchEvents || [];

  const scrollRef = useRef(null);
  const [active, setActive] = useState(0);

  const cardWidth = 200;

  const scrollRight = () => {
    if (!scrollRef.current) return;

    const next = Math.min(active + 1, movies.length - 1);

    scrollRef.current.scrollTo({
      left: next * cardWidth,
      behavior: "smooth",
    });

    setActive(next);
  };

  const scrollLeft = () => {
    if (!scrollRef.current) return;

    const prev = Math.max(active - 1, 0);

    scrollRef.current.scrollTo({
      left: prev * cardWidth,
      behavior: "smooth",
    });

    setActive(prev);
  };

  const formatCount = (count) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count;
  };

  return (
    <section className="w-[90vw] m-auto py-12 mt-8 ">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-semibold text-white">
          Must-Watch Shows
        </h1>

        <div className="flex items-center gap-1 bg-[#0F0F10] border border-gray-800 rounded-xl px-6 py-3">

          <button
            onClick={scrollLeft}
            className="w-13 h-13 rounded-xl bg-[#181818] flex items-center justify-center hover:bg-[#222]"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>

          <div className="flex items-center gap-2">
            {[0, 1, 2, 3].map((index) => (
              <div
                key={index}
                className={`h-1 rounded-full transition-all duration-300 ${
                  active % 4 === index
                    ? "w-5 bg-red-600"
                    : "w-4 bg-[#3B3B3B]"
                }`}
              />
            ))}
          </div>

          <button
            onClick={scrollRight}
            className="w-13 h-13 rounded-xl bg-[#181818] flex items-center justify-center hover:bg-[#222]"
          >
            <ChevronRight size={24} className="text-white" />
          </button>

        </div>

      </div>

      {/* Cards */}
      <div
        ref={scrollRef}
        className="flex gap-5 h-[47vh] overflow-x-auto no-scrollbar scroll-smooth h-fit"
      >

        {movies.map((movie) => (

          <div
            key={movie.id}
            className="w-fit rounded-xl overflow-hidden border border-gray-700 bg-[#141418] shrink-0 p-2.5 h-fit"
          >

            <img
              src={movie.image}
              alt={movie.name}
              className="w-full h-68.5 object-cover rounded-lg"
            />
<div className="flex items-center gap-6 mt-3">
  {/* Duration */}
  <div className="flex items-center gap-1 bg-[#1B1B1D] border border-gray-700 rounded-full px-2 py-0.5">
    <Clock3 size={15} className="text-white" />

    <span className="text-[12px] text-gray-300 ">
      {movie.duration}
    </span>
  </div>

  {/* Rating */}
  <div className="flex items-center gap-1 bg-[#1B1B1D] border border-gray-700 rounded-full px-2 py-1">
    <StarRating value={movie.rating} count={5} className="font-bold" />

    <span className="text-[9px] text-gray-400 font-bold">
      {formatCount(movie.totalRatings)}
    </span>
  </div>
</div>

          </div>

        ))}

      </div>

    </section>
  );
}
