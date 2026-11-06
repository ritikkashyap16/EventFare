import { useState } from "react";
import { Link } from "react-router-dom";
import { useHomePage } from "./HomePageContext";

const TABS = [
  { key: "trending", label: "Trending" },
  { key: "newOnSmallfare", label: "New on Smallfare" },
  { key: "comingSoon", label: "Coming soon" },
];

const MovieSections = () => {
  const { homeData } = useHomePage();
  const [activeTab, setActiveTab] = useState(TABS[0].key);

  const sections = homeData?.movieSections ?? {};
  const hasAnyItems = TABS.some((tab) => sections[tab.key]?.items?.length);

  if (!hasAnyItems) return null;

  const currentMovies = sections[activeTab]?.items ?? [];

  return (
    <section className="w-full bg-black px-[4vw] py-16 text-white">
      <div className="mx-auto w-full max-w-[1920px]">
        
        <div
          role="tablist"
          aria-label="Browse titles"
          className="mb-[clamp(2.5rem,7vh,6rem)] flex flex-wrap items-center justify-center gap-x-[clamp(2rem,8vw,10rem)] gap-y-4"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                id={`tab-${tab.key}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${tab.key}`}
                onClick={() => setActiveTab(tab.key)}
                className={`group relative cursor-pointer border-0 bg-transparent px-0 pb-3 text-[clamp(1.1rem,2.2vw,2.6rem)] font-light uppercase tracking-tight transition-colors duration-300 ${
                  isActive ? "text-white" : "text-white/80 hover:text-white"
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[3px] bg-red-600 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            );
          })}
        </div>

       
        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
        >
          {currentMovies.length === 0 ? (
            <p className="py-16 text-center text-white/60">Nothing here yet. Check back soon.</p>
          ) : (
            <ul className="grid grid-cols-1 gap-[clamp(1rem,2.4vw,3rem)] sm:grid-cols-2 lg:grid-cols-3">
              {currentMovies.map((movie) => (
                <li key={movie.id}>
                  <Link
                    to={movie.path ?? "#"}
                    className="group relative block aspect-[5/3] overflow-hidden bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <img
                      src={movie.imageUrl}
                      alt={movie.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                    />
                    
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                    <div className="absolute inset-x-4 bottom-3 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      <h3 className="truncate text-[clamp(0.9rem,1.1vw,1.25rem)] font-semibold">
                        {movie.title}
                      </h3>
                      {movie.subtitle && (
                        <p className="mt-0.5 truncate text-[clamp(0.7rem,0.85vw,0.95rem)] text-white/70">
                          {movie.subtitle}
                        </p>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default MovieSections;