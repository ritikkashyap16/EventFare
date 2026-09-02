import { useMemo, useRef, useState } from "react";
import { Bell, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useHomePage } from "./HomePageContext";
import { useNavigate } from "react-router-dom";
const MovieSection = () => {
  const { homeData } = useHomePage();
  const navigate = useNavigate();
  const listing = homeData?.movieListing ?? {};
  const [activeTab, setActiveTab] = useState("musicStudio");
  const [genre, setGenre] = useState("All Genres");
  const [language, setLanguage] = useState("All Languages");
  const comingSoonRef = useRef(null);
  const mainItemsRef = useRef(null);
  const musicStudioItems = listing?.musicStudio?.items ?? [];
  const laughterTherapyItems = listing?.laughterTherapy?.items ?? [];
  const techEventItems = listing?.techEvents?.items ?? [];
  const gameItems = listing?.games?.items ?? [];
  const comingSoonItems = listing?.comingSoon?.items ?? [];
  const activeItems = activeTab === "musicStudio" ? musicStudioItems : activeTab === "laughterTherapy" ? laughterTherapyItems : activeTab === "techEvents" ? techEventItems : gameItems;
  const mainIsMovieType = activeTab === "musicStudio" || activeTab === "laughterTherapy";
  const navigation = listing?.navigation?.filter((item) => ["musicStudio", "laughterTherapy", "techEvents", "games"].includes(item.key)) ?? [
    { key: "musicStudio", label: "Music Studio" },
    { key: "laughterTherapy", label: "Laughter Therapy" },
    { key: "techEvents", label: "Tech Events" },
    { key: "games", label: "Games" }
  ];
  const genres = useMemo(() => {
    const dataGenres = listing?.filters?.genres ?? [];
    const itemGenres = activeItems.map((item) => item.genre).filter(Boolean);
    const merged = [...dataGenres, ...itemGenres].filter((item) => item !== "All Genres");
    return ["All Genres", ...Array.from(new Set(merged))];
  }, [listing?.filters?.genres, activeItems]);
  const languages = useMemo(() => {
    const dataLanguages = listing?.filters?.languages ?? [];
    const itemLanguages = activeItems.map((item) => item.language).filter(Boolean);
    const merged = [...dataLanguages, ...itemLanguages].filter((item) => item !== "All Languages");
    return ["All Languages", ...Array.from(new Set(merged))];
  }, [listing?.filters?.languages, activeItems]);
  const filteredMainItems = useMemo(() => {
    if (!mainIsMovieType) return activeItems;
    return activeItems.filter((item) => {
      const genreMatch = genre === "All Genres" || item.genre === genre;
      const languageMatch = language === "All Languages" || item.language === language;
      return genreMatch && languageMatch;
    });
  }, [activeItems, genre, language, mainIsMovieType]);
  const filteredComingSoonItems = comingSoonItems;
  const changeTab = (tab) => {
    setActiveTab(tab);
    setGenre("All Genres");
    setLanguage("All Languages");
  };
  const handleCardClick = (item) => {
    if (item?.path) {
      navigate(item.path);
    }
  };
  const handleNotify = (item) => {
    alert(`You will be notified when ${item?.title || item?.name || "this item"} is available.`);
  };
  const scrollRight = () => {
    mainItemsRef.current?.scrollBy({ left: 320, behavior: "smooth" });
  };
  const scrollComingSoon = (direction) => {
    if (!comingSoonRef.current) return;
    comingSoonRef.current.scrollBy({
      left: direction === "right" ? 320 : -320,
      behavior: "smooth"
    });
  };
  const renderSelect = (value, setValue, options, width) => (
    <div className="relative shrink-0">
      <select value={value} onChange={(e) => setValue(e.target.value)} className="h-[42px] appearance-none whitespace-nowrap rounded-md bg-white px-[0.8vw] pr-[2.3vw] text-[0.7vw] font-medium text-black outline-none" style={{ width }}>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <ChevronDown size={15} className="pointer-events-none absolute right-[0.7vw] top-1/2 -translate-y-1/2 text-black" />
    </div>
  );
  const renderMovieCard = (item) => (
    <article key={item.id} className="group w-[12vw] min-w-[10vw] shrink-0">
      <div role="button" tabIndex={0} onClick={() => handleCardClick(item)} onKeyDown={(event) => event.key === "Enter" && handleCardClick(item)} className="block w-full text-left">
        <div className="relative aspect-[0.7] w-full overflow-hidden rounded-md bg-zinc-900">
          <img src={item.posterUrl || item.imageUrl} alt={item.title || item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
          {item.badge && <span className="absolute left-0 top-0 rounded-br-md bg-red-600 px-[0.45vw] py-[0.25vw] text-[0.48vw] font-semibold uppercase text-white">{item.badge}</span>}
        </div>
      </div>
      <h3 className="mt-[0.65vw] truncate text-[0.72vw] font-bold uppercase text-white">{item.title || item.name}</h3>
      {item.subtitle && <p className="mt-[0.15vw] truncate text-[0.55vw] text-white/55">{item.subtitle}</p>}
      <p className="mt-[0.3vw] truncate text-[0.55vw] text-white/70">{item.language || "Hindi"}</p>
      <p className="mt-[0.15vw] truncate text-[0.55vw] text-white/70">{item.genre || "Music"}</p>
      <div className="mt-[0.75vw] flex items-center gap-[0.45vw]">
        <button type="button" onClick={() => handleCardClick(item)} className="h-[28px] rounded-sm bg-red-600 px-[0.75vw] text-[0.5vw] font-bold uppercase text-white transition hover:bg-red-700">{item.actions?.primary || "Book"}</button>
        <button type="button" onClick={() => handleCardClick(item)} className="h-[28px] rounded-sm border border-red-600 px-[0.7vw] text-[0.5vw] font-bold uppercase text-white transition hover:bg-red-600">{item.actions?.secondary || "Read More"}</button>
      </div>
    </article>
  );
  const renderComingSoonCard = (item) => (
    <article key={item.id} className="group w-[10.9vw] min-w-[10.9vw] shrink-0">
      <div role="button" tabIndex={0} onClick={() => handleCardClick(item)} onKeyDown={(event) => event.key === "Enter" && handleCardClick(item)} className="block w-full text-left">
        <div className="relative aspect-[0.7] w-full overflow-hidden rounded-md bg-zinc-900">
          <img src={item.posterUrl || item.imageUrl} alt={item.title || item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
        </div>
      </div>
      <h3 className="mt-[0.65vw] truncate text-[0.72vw] font-bold uppercase text-white">{item.title || item.name}</h3>
      {item.subtitle && <p className="mt-[0.15vw] truncate text-[0.55vw] text-white/55">{item.subtitle}</p>}
      <p className="mt-[0.3vw] truncate text-[0.55vw] text-white/70">{item.language || "Hindi"}</p>
      <p className="mt-[0.15vw] truncate text-[0.55vw] text-white/70">{item.genre || "Action"}</p>
      <p className="mt-[0.2vw] truncate text-[0.55vw] text-white/70">{item.releaseText || (item.releaseDate ? `Releasing on ${item.releaseDate}` : "Releasing Soon")}</p>
      <div className="mt-[0.75vw] flex items-center gap-[0.45vw]">
        <button type="button" onClick={() => handleCardClick(item)} className="h-[28px] rounded-sm border border-red-600 px-[0.7vw] text-[0.5vw] font-bold uppercase text-white transition hover:bg-red-600">{item.actions?.primary || "Read More"}</button>
        <button type="button" onClick={() => handleNotify(item)} aria-label={`Notify me for ${item.title || item.name}`} className="flex h-[28px] w-[31px] items-center justify-center rounded-sm border border-red-600 text-white transition hover:bg-red-600"><Bell size={12} /></button>
      </div>
    </article>
  );
  const renderEventCard = (item) => (
    <article key={item.id} className="group w-[14vw] min-w-[14vw] shrink-0">
      <div role="button" tabIndex={0} onClick={() => handleCardClick(item)} onKeyDown={(event) => event.key === "Enter" && handleCardClick(item)} className="block w-full text-left">
        <div className="relative aspect-[0.72] w-full overflow-hidden rounded-md bg-zinc-900">
          <img src={item.posterUrl || item.imageUrl} alt={item.title || item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
          {item.badge && <span className="absolute left-0 top-0 rounded-br-md bg-red-600 px-[0.5vw] py-[0.3vw] text-[0.48vw] font-semibold uppercase text-white">{item.badge}</span>}
        </div>
      </div>
      <h3 className="mt-[0.65vw] truncate text-[0.72vw] font-bold uppercase text-white">{item.title || item.name}</h3>
      {item.subtitle && <p className="mt-[0.2vw] truncate text-[0.55vw] text-white/60">{item.subtitle}</p>}
      {item.eventDate && <p className="mt-[0.25vw] truncate text-[0.55vw] text-white/65">{item.eventDate}</p>}
      {item.eventTime && <p className="mt-[0.15vw] text-[0.55vw] text-white/60">{item.eventTime}</p>}
      {item.venue && <p className="mt-[0.15vw] truncate text-[0.55vw] text-white/55">{item.venue}</p>}
      <button type="button" onClick={() => handleCardClick(item)} className="mt-[0.75vw] h-[28px] rounded-sm bg-red-600 px-[0.8vw] text-[0.5vw] font-bold uppercase text-white transition hover:bg-red-700">{item.actions?.primary || "Read More"}</button>
    </article>
  );
  const renderGameCard = (item) => (
    <article key={item.id} className="group w-[14vw] min-w-[14vw] shrink-0">
      <div role="button" tabIndex={0} onClick={() => handleCardClick(item)} onKeyDown={(event) => event.key === "Enter" && handleCardClick(item)} className="block w-full text-left">
        <div className="relative aspect-[0.72] w-full overflow-hidden rounded-md bg-zinc-900">
          <img src={item.posterUrl || item.imageUrl} alt={item.title || item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
        </div>
      </div>
      <h3 className="mt-[0.65vw] truncate text-[0.72vw] font-bold uppercase text-white">{item.title || item.name}</h3>
      {item.subtitle && <p className="mt-[0.2vw] truncate text-[0.55vw] text-white/60">{item.subtitle}</p>}
      {item.gameType && <p className="mt-[0.25vw] truncate text-[0.55vw] text-white/65">{item.gameType}</p>}
      {item.difficulty && <p className="mt-[0.15vw] truncate text-[0.55vw] text-white/55">Difficulty: {item.difficulty}</p>}
      <div className="mt-[0.75vw] flex items-center gap-[0.45vw]">
        <button type="button" onClick={() => handleCardClick(item)} className="h-[28px] rounded-sm bg-red-600 px-[0.8vw] text-[0.5vw] font-bold uppercase text-white transition hover:bg-red-700">{item.actions?.primary || "Play Now"}</button>
        <button type="button" onClick={() => handleCardClick(item)} className="h-[28px] rounded-sm border border-red-600 px-[0.7vw] text-[0.5vw] font-bold uppercase text-white transition hover:bg-red-600">{item.actions?.secondary || "Read More"}</button>
      </div>
    </article>
  );
  const renderMainContent = () => {
    if (activeTab === "techEvents") {
      return <div className="relative mt-[2vw] w-full"><div ref={mainItemsRef} className="flex w-full gap-[1.8vw] overflow-x-auto pb-[1vw] scroll-smooth" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>{activeItems.map(renderEventCard)}</div>{activeItems.length > 5 && <button type="button" onClick={scrollRight} aria-label="Next tech events" className="absolute right-[0.5vw] top-[40%] flex h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg"><ChevronRight size={19} /></button>}</div>;
    }
    if (activeTab === "games") {
      return <div className="relative mt-[2vw] w-full"><div ref={mainItemsRef} className="flex w-full gap-[1.8vw] overflow-x-auto pb-[1vw] scroll-smooth" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>{activeItems.map(renderGameCard)}</div>{activeItems.length > 5 && <button type="button" onClick={scrollRight} aria-label="Next games" className="absolute right-[0.5vw] top-[40%] flex h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg"><ChevronRight size={19} /></button>}</div>;
    }
    return <div className="mt-[2vw] grid w-full grid-cols-5 gap-x-[2vw] gap-y-[3vw]">{filteredMainItems.map(renderMovieCard)}</div>;
  };
  return (
    <section className="w-[100vw] overflow-hidden bg-black px-[3vw] pb-[6vw] pt-[2vw] text-white">
      <nav className="w-full border-b border-red-600">
        <div className="flex min-h-[60px] w-full items-center gap-[4.5vw] overflow-x-auto">
          {navigation.map((item) => (
            <button key={item.key} type="button" onClick={() => changeTab(item.key)} className={`relative flex h-[60px] shrink-0 items-center text-[0.9vw] font-semibold transition ${activeTab === item.key ? "text-white" : "text-white/55 hover:text-white"}`}>
              {item.label}
              {activeTab === item.key && <span className="absolute bottom-0 left-0 h-[2px] w-full bg-red-600" />}
            </button>
          ))}
        </div>
      </nav>
      <main className="w-full pt-[3vw]">
        <div className="flex w-full items-center justify-between">
          <h2 className="text-left text-[1.55vw] font-bold uppercase tracking-tight">{activeTab === "musicStudio" ? listing?.musicStudio?.title || "Music Studio" : activeTab === "laughterTherapy" ? listing?.laughterTherapy?.title || "Laughter Therapy" : activeTab === "techEvents" ? listing?.techEvents?.title || "Tech Events" : listing?.games?.title || "Games"}</h2>
          {mainIsMovieType && <div className="flex items-center gap-[0.5vw]">{renderSelect(genre, setGenre, genres, "10vw")}{renderSelect(language, setLanguage, languages, "10.5vw")}</div>}
        </div>
        {renderMainContent()}
        <section className="mt-[6vw] w-full border-t border-white/10 pt-[3.5vw]">
          <div className="flex w-full items-center">
            <h2 className="text-left text-[1.55vw] font-bold uppercase tracking-tight">{listing?.comingSoon?.title || "Coming Soon"}</h2>
          </div>
          <div className="relative mt-[2vw] w-full">
            <div ref={comingSoonRef} className="flex w-full gap-[1.8vw] overflow-x-auto pb-[1vw] pr-[8vw] scroll-smooth" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>{filteredComingSoonItems.map(renderComingSoonCard)}</div>
            {filteredComingSoonItems.length > 4 && <button type="button" onClick={() => scrollComingSoon("left")} aria-label="Previous coming soon" className="absolute left-[0.5vw] top-[40%] hidden h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg md:flex"><ChevronLeft size={19} /></button>}
            {filteredComingSoonItems.length > 4 && <button type="button" onClick={() => scrollComingSoon("right")} aria-label="Next coming soon" className="absolute right-[0.5vw] top-[40%] flex h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg transition hover:scale-105"><ChevronRight size={19} /></button>}
          </div>
        </section>
      </main>
    </section>
  );
};
export default MovieSection;