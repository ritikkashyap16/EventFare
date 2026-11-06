import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Globe2,
  Grid2X2,
  Music2,
  Palette,
  Smile,
  Theater,
  Trophy,
  Wrench,
} from "lucide-react";
import { useHomePage } from "./HomePageContext";

const ICON_MAP = {
  music: Music2,
  smile: Smile,
  globe: Globe2,
  gamepad: Gamepad2,
  trophy: Trophy,
  theatre: Theater,
  tools: Wrench,
  palette: Palette,
  grid: Grid2X2,
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const outlineNumber = "text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.55)]";

const arrowClass = `absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-white text-black shadow-lg transition hover:scale-105 md:flex ${focusRing}`;

const CardRail = ({ items }) => {
  const ref = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 2,
    });
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update, items.length]);

  const scrollByPage = (dir) =>
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <div className="relative">
      <ul
        ref={ref}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-[clamp(0.75rem,0.9vw,1.25rem)] overflow-x-auto pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <li key={item.id} className="w-[clamp(14rem,21vw,26rem)] shrink-0 snap-start">
            <Link
              to={item.path ?? "#"}
              className={`group relative block aspect-[3/4] overflow-hidden bg-zinc-900 ${focusRing}`}
            >
              <img
                src={item.imageUrl}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"
              />

              <span
                aria-hidden="true"
                className={`absolute left-3 top-1 text-[clamp(4rem,7vw,9rem)] font-bold leading-none tracking-tight ${outlineNumber}`}
              >
                {item.number || String(index + 1).padStart(2, "0")}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-4">
                {item.subtitle && (
                  <p className="text-[clamp(0.75rem,0.85vw,1rem)] font-semibold text-white">
                    {item.subtitle}
                  </p>
                )}
                <h3 className="mt-1 text-[clamp(0.95rem,1.1vw,1.3rem)] font-bold text-white">
                  {item.title}
                </h3>
                {item.countText && (
                  <p className="mt-1 text-[clamp(0.7rem,0.8vw,0.95rem)] text-white/60">
                    {item.countText}
                  </p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {!edges.start && (
        <button
          type="button"
          onClick={() => scrollByPage(-1)}
          aria-label="Previous events"
          className={`${arrowClass} left-2`}
        >
          <ChevronLeft size={19} />
        </button>
      )}
      {!edges.end && (
        <button
          type="button"
          onClick={() => scrollByPage(1)}
          aria-label="Next events"
          className={`${arrowClass} right-2`}
        >
          <ChevronRight size={19} />
        </button>
      )}
    </div>
  );
};

const VibeBadge = ({ action }) => (
  <Link
    to={action?.path ?? "/events"}
    aria-label={action?.label || "Explore all events"}
    className={`relative flex h-[clamp(6.5rem,8vw,9rem)] w-[clamp(6.5rem,8vw,9rem)] shrink-0 items-center justify-center rounded-full ${focusRing}`}
  >
    <svg viewBox="0 0 120 120" aria-hidden="true" className="absolute inset-0 h-full w-full">
      <defs>
        <path id="vibe-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
      </defs>
      <text fill="white" fontSize="10" fontWeight="500" letterSpacing="2">
        <textPath href="#vibe-circle" textLength="284" lengthAdjust="spacing">
          CHOOSE YOUR VIBE • CHOOSE YOUR VIBE •
        </textPath>
      </text>
    </svg>
    <span className="flex h-[60%] w-[60%] items-center justify-center rounded-full bg-red-600 text-white transition duration-300 hover:scale-105 hover:bg-red-700">
      <ArrowUpRight size={30} strokeWidth={1.6} />
    </span>
  </Link>
);

const ExploreEventsSection = () => {
  const { homeData } = useHomePage();
  const exploreData = homeData?.exploreEvents;
  const [activeCategory, setActiveCategory] = useState("musicStudio");

  if (!exploreData) return null;

  const categoryItems =
    exploreData.categories?.[activeCategory]?.items ?? exploreData.featuredItems ?? [];
  const categoryNav = exploreData.categoryNavigation ?? [];
  const avatars = (exploreData.moreCategoriesImages ?? []).slice(0, 4);

  return (
    <section className="w-full overflow-hidden bg-black py-20 text-white">
      <div className="mx-auto max-w-[1920px]">
        <div className="lg:grid lg:grid-cols-[34%_1fr]">
          
          <div className="relative px-6 lg:pl-[4vw] lg:pr-0">
            <p className="text-[clamp(0.7rem,0.8vw,0.95rem)] font-semibold uppercase tracking-[0.35em] text-red-500">
              {exploreData.eyebrow}
            </p>

            <h2 className="mt-4 text-[clamp(3.5rem,7vw,8.5rem)] font-extrabold leading-none tracking-tight">
              {exploreData.title}
              <span className="relative mt-2 block w-fit font-['Playfair_Display'] text-[1.15em] font-normal italic leading-[0.95]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 180"
                  fill="none"
                  className="absolute -left-[6%] -top-[12%] -z-10 h-[135%] w-[125%]"
                >
                  <ellipse
                    cx="215"
                    cy="90"
                    rx="200"
                    ry="62"
                    stroke="#b91c1c"
                    strokeWidth="5"
                    transform="rotate(-8 215 90)"
                  />
                </svg>
                {exploreData.subtitle}
              </span>
            </h2>

            <p className="mt-12 max-w-[22ch] text-[clamp(1rem,1.3vw,1.6rem)] leading-relaxed">
              {exploreData.description}
            </p>

            <div className="mt-8 flex items-center gap-3">
              {avatars.length > 0 && (
                <div className="flex -space-x-3">
                  {avatars.map((image, index) => (
                    <img
                      key={`${image}-${index}`}
                      src={image}
                      alt=""
                      className="h-10 w-10 rounded-full border-2 border-black object-cover"
                    />
                  ))}
                </div>
              )}
              <span className="text-[clamp(0.7rem,0.8vw,0.95rem)] text-white/70">
                {exploreData.moreCategoriesText}
              </span>
            </div>

            <div className="mt-10 lg:absolute lg:-right-14 lg:bottom-6 lg:z-10 lg:mt-0">
              <VibeBadge action={exploreData.action} />
            </div>
          </div>

          <div className="mt-14 min-w-0 pl-6 lg:mt-0 lg:pl-[6vw]">
            {categoryItems.length === 0 ? (
              <p className="py-16 text-white/60">No events in this category yet.</p>
            ) : (
              <CardRail key={activeCategory} items={categoryItems} />
            )}
          </div>
        </div>

        {categoryNav.length > 0 && (
          <ul className="mx-auto mt-20 flex w-[92%] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categoryNav.map((category) => {
              const Icon = ICON_MAP[category.icon] || Grid2X2;
              const isActive = activeCategory === category.key;
              return (
                <li
                  key={category.key}
                  className="flex h-12 min-w-16 flex-1 items-center justify-center border-r border-white/30 last:border-r-0"
                >
                  <button
                    type="button"
                    onClick={() => setActiveCategory(category.key)}
                    aria-label={category.label}
                    aria-pressed={isActive}
                    className={`flex cursor-pointer items-center justify-center border-0 bg-transparent p-2 transition-colors ${focusRing} ${
                      isActive ? "text-red-500" : "text-white hover:text-red-400"
                    }`}
                  >
                    <Icon
                      className="h-[clamp(1.75rem,2.4vw,2.75rem)] w-[clamp(1.75rem,2.4vw,2.75rem)]"
                      strokeWidth={isActive ? 1.9 : 1.5}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};

export default ExploreEventsSection;