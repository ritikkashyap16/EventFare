import { useState } from "react";
import { useHomePage } from "./HomePageContext";
import { useNavigate } from "react-router-dom";

const MovieSections = () => {
  const { homeData } = useHomePage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("trending");

  const sections = homeData?.movieSections || {};

  const tabs = [
    { key: "trending", label: "TRENDING" },
    { key: "newOnSmallfare", label: "NEW ON SMALLFARE" },
    { key: "comingSoon", label: "COMING SOON" },
  ];

  const currentMovies = sections[activeTab]?.items || [];

  return (
    <section className="w-[100vw] bg-black px-[4vw] py-[3vw] text-white">
      <div className="mx-auto w-full max-w-[1450px]">
        <div className="mb-[2.8vw] flex items-center justify-center gap-[10vw] mb-[10vh]">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button key={tab.key} type="button" onClick={() => setActiveTab(tab.key)} className={`group relative pb-[0.7vw] text-[1.2vw] font-light tracking-tight transition-all duration-300 ${isActive ? "text-white" : "text-white/80 hover:text-white"}`}>
                {tab.label}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-red-600 transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
              </button>
            );
          })}
        </div>

        <div className="grid w-full grid-cols-3 gap-[1.3vw]">
          {currentMovies.map((movie) => (
            <button key={movie.id} type="button" onClick={() => navigate(movie.path)} className="group w-[28vw] relative aspect-[1.85/1] overflow-hidden rounded-[1px] bg-white/5 text-left transition-transform duration-300 hover:scale-[1.015]">
              <img src={movie.imageUrl} alt={movie.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-[0.7vw] left-[0.8vw] right-[0.8vw]">
                <h3 className="truncate text-[0.85vw] font-semibold text-white">
                  {movie.title}
                </h3>
                {movie.subtitle && (
                  <p className="mt-[0.15vw] truncate text-[0.58vw] text-white/65">
                    {movie.subtitle}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieSections;