// import { useMemo, useState } from "react";
// import { Link } from "react-router-dom";
// import { Bell, ChevronDown } from "lucide-react";
// import { useHomePage } from "./HomePageContext";

// const TABS = [
//   { key: "nowShowing", label: "Now Showing" },
//   { key: "comingSoon", label: "Coming Soon" },
//   { key: "techEvents", label: "Tech Events" },
//   { key: "offers", label: "Offers" },
// ];
// const FILTER_TABS = ["nowShowing", "comingSoon"];

// const ORDER_OPTIONS = [
//   { value: "", label: "Release Date" },
//   { value: "newest", label: "Newest first" },
//   { value: "oldest", label: "Oldest first" },
// ];

// const focusRing =
//   "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

// const btnBase = `inline-flex h-[clamp(2.25rem,2.5vw,3rem)] cursor-pointer items-center justify-center rounded-md px-[clamp(1rem,1.6vw,2rem)] text-[clamp(0.7rem,0.8vw,0.95rem)] no-underline transition ${focusRing}`;
// const primaryBtn = `${btnBase} border-0 bg-gradient-to-b from-red-600 to-red-800 font-bold uppercase text-white hover:opacity-90`;
// const outlineBtn = `${btnBase} border border-red-700 bg-black font-semibold text-white hover:bg-red-700/20`;

// const titleClass =
//   "mt-[clamp(0.9rem,1.4vw,1.75rem)] truncate text-[clamp(0.95rem,1.2vw,1.4rem)] font-normal uppercase text-white";
// const metaClass = "mt-1.5 truncate text-[clamp(0.7rem,0.8vw,0.95rem)] text-white/55";

// const nameOf = (item) => item.title || item.name;

// const uniqueById = (items) => {
//   const seen = new Set();
//   return items.filter((item) => {
//     if (seen.has(item.id)) return false;
//     seen.add(item.id);
//     return true;
//   });
// };

// const toTime = (value) => {
//   const time = Date.parse(value);
//   return Number.isNaN(time) ? null : time;
// };

// const Poster = ({ item, aspect = "aspect-[0.77]" }) => {
//   const [failed, setFailed] = useState(false);
//   const src = item.posterUrl || item.imageUrl;
//   const badge = item.badge || (item.isNew ? "New Release" : "");

//   return (
//     <Link
//       to={item.path ?? "#"}
//       aria-label={nameOf(item)}
//       className={`relative block overflow-hidden rounded-md bg-gradient-to-br from-zinc-800 to-zinc-950 ${aspect} ${focusRing}`}
//     >
//       {src && !failed && (
//         <img
//           src={src}
//           alt=""
//           loading="lazy"
//           onError={() => setFailed(true)}
//           className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
//         />
//       )}
//       {badge && (
//         <span className="absolute left-0 top-0 bg-red-700 px-2 py-1 text-[clamp(0.6rem,0.7vw,0.8rem)] font-semibold leading-none text-white">
//           {badge}
//         </span>
//       )}
//     </Link>
//   );
// };

// const CardText = ({ item, children }) => (
//   <>
//     <h3 className={titleClass}>{nameOf(item)}</h3>
//     {item.subtitle && <p className={metaClass}>{item.subtitle}</p>}
//     {children}
//   </>
// );

// const MovieCard = ({ item }) => (
//   <article className="group">
//     <Poster item={item} />
//     <CardText item={item}>
//       {item.language && <p className={metaClass}>{item.language}</p>}
//       {item.genre && <p className={metaClass}>{item.genre}</p>}
//     </CardText>
//     <div className="mt-[clamp(1rem,1.5vw,1.75rem)] flex flex-wrap items-center gap-3">
//       <Link to={item.path ?? "#"} className={primaryBtn}>
//         {item.actions?.primary || "Book"}
//       </Link>
//       <Link to={item.path ?? "#"} className={outlineBtn}>
//         {item.actions?.secondary || "Read More"}
//       </Link>
//     </div>
//   </article>
// );

// const ComingSoonCard = ({ item, notified, onNotify }) => (
//   <article className="group">
//     <Poster item={item} />
//     <CardText item={item}>
//       {item.language && <p className={metaClass}>{item.language}</p>}
//       {item.genre && <p className={metaClass}>{item.genre}</p>}
//       {(item.releaseText || item.releaseDate) && (
//         <p className={metaClass}>{item.releaseText || `Releasing on ${item.releaseDate}`}</p>
//       )}
//     </CardText>
//     <div className="mt-[clamp(1rem,1.5vw,1.75rem)] flex items-center gap-3">
//       <Link to={item.path ?? "#"} className={outlineBtn}>
//         {item.actions?.primary || "Read More"}
//       </Link>
//       <button
//         type="button"
//         onClick={() => onNotify(item.id)}
//         aria-pressed={notified}
//         aria-label={`Notify me about ${nameOf(item)}`}
//         className={`flex h-[clamp(2.25rem,2.5vw,3rem)] w-[clamp(2.25rem,2.5vw,3rem)] cursor-pointer items-center justify-center rounded-md border border-red-700 text-white transition ${focusRing} ${
//           notified ? "bg-red-700" : "bg-black hover:bg-red-700/20"
//         }`}
//       >
//         <Bell size={15} fill={notified ? "currentColor" : "none"} />
//       </button>
//     </div>
//   </article>
// );

// const EventCard = ({ item }) => (
//   <article className="group">
//     <Poster item={item} />
//     <CardText item={item}>
//       {item.eventDate && <p className={metaClass}>{item.eventDate}</p>}
//       {item.eventTime && <p className={metaClass}>{item.eventTime}</p>}
//       {item.venue && <p className={metaClass}>{item.venue}</p>}
//     </CardText>
//     <Link to={item.path ?? "#"} className={`${primaryBtn} mt-[clamp(1rem,1.5vw,1.75rem)]`}>
//       {item.actions?.primary || "Read More"}
//     </Link>
//   </article>
// );

// const OfferCard = ({ item }) => (
//   <article className="group">
//     <Poster item={item} aspect="aspect-[16/10]" />
//     <CardText item={item}>
//       {item.validTill && <p className={metaClass}>Valid till {item.validTill}</p>}
//     </CardText>
//     <Link to={item.path ?? "#"} className={`${primaryBtn} mt-[clamp(1rem,1.5vw,1.75rem)]`}>
//       {item.actions?.primary || "Learn more"}
//     </Link>
//   </article>
// );

// const CARD_BY_TAB = {
//   nowShowing: MovieCard,
//   comingSoon: ComingSoonCard,
//   techEvents: EventCard,
//   offers: OfferCard,
// };

// const FilterSelect = ({ label, value, onChange, options }) => (
//   <div className="relative shrink-0">
//     <select
//       value={value}
//       onChange={(e) => onChange(e.target.value)}
//       aria-label={label}
//       className={`h-[clamp(2.5rem,2.8vw,3.4rem)] w-[clamp(8rem,11.5vw,14rem)] cursor-pointer appearance-none rounded-sm border border-white/70 bg-black pl-4 pr-10 text-[clamp(0.8rem,0.9vw,1.05rem)] text-white outline-none ${focusRing}`}
//     >
//       {options.map((option) => (
//         <option key={option.value} value={option.value}>
//           {option.label}
//         </option>
//       ))}
//     </select>
//     <ChevronDown
//       size={16}
//       aria-hidden="true"
//       className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white"
//     />
//   </div>
// );

// const MovieSection = () => {
//   const { homeData } = useHomePage();
//   const listing = homeData?.movieListing;

//   const [activeTab, setActiveTab] = useState("nowShowing");
//   const [category, setCategory] = useState("");
//   const [order, setOrder] = useState("");
//   const [notified, setNotified] = useState(() => new Set());

//   const itemsByTab = useMemo(
//     () => ({
   
//       nowShowing:
//         listing?.nowShowing?.items ??
//         uniqueById([
//           ...(listing?.musicStudio?.items ?? []),
//           ...(listing?.laughterTherapy?.items ?? []),
//         ]),
//       comingSoon: listing?.comingSoon?.items ?? [],
//       techEvents: listing?.techEvents?.items ?? [],
//       offers: listing?.offers?.items ?? listing?.games?.items ?? [],
//     }),
//     [listing]
//   );

//   const activeItems = itemsByTab[activeTab];
//   const showFilters = FILTER_TABS.includes(activeTab);

//   const categoryOptions = useMemo(() => {
//     const genres = [...new Set(activeItems.map((item) => item.genre).filter(Boolean))];
//     return [{ value: "", label: "Category" }, ...genres.map((g) => ({ value: g, label: g }))];
//   }, [activeItems]);

//   const visibleItems = useMemo(() => {
//     let items =
//       showFilters && category ? activeItems.filter((item) => item.genre === category) : activeItems;

//     if (showFilters && order) {
//       const dir = order === "newest" ? -1 : 1;
//       items = [...items].sort((a, b) => {
//         const ta = toTime(a.releaseDate);
//         const tb = toTime(b.releaseDate);
//         return ta === null || tb === null ? 0 : (ta - tb) * dir;
//       });
//     }
//     return items;
//   }, [activeItems, category, order, showFilters]);

//   const changeTab = (key) => {
//     setActiveTab(key);
//     setCategory("");
//     setOrder("");
//   };

//   const toggleNotify = (id) =>
//     setNotified((prev) => {
//       const next = new Set(prev);
//       if (next.has(id)) next.delete(id);
//       else next.add(id);
//       return next;
//     });

//   if (!Object.values(itemsByTab).some((items) => items.length)) return null;

//   const Card = CARD_BY_TAB[activeTab];
//   const gridCols =
//     activeTab === "offers"
//       ? "sm:grid-cols-2 lg:grid-cols-3"
//       : "grid-cols-2 md:grid-cols-3 lg:grid-cols-5";

//   return (
//     <section
//       id="events"
//       className="w-full bg-black px-[4vw] pb-24 pt-8 font-['Open_Sans'] text-white"
//     >
//       <div
//         role="tablist"
//         aria-label="Event categories"
//         className="flex flex-wrap justify-between gap-x-6 border-b-2 border-red-800"
//       >
//         {TABS.map((tab) => {
//           const isActive = activeTab === tab.key;
//           return (
//             <button
//               key={tab.key}
//               id={`tab-${tab.key}`}
//               type="button"
//               role="tab"
//               aria-selected={isActive}
//               aria-controls="movie-section-panel"
//               onClick={() => changeTab(tab.key)}
//               className={`-mb-[2px] cursor-pointer border-0 border-b-4 bg-transparent px-1 pb-3 text-[clamp(1.1rem,2.1vw,2.5rem)] font-medium text-white transition-colors ${focusRing} ${
//                 isActive ? "border-red-600" : "border-transparent hover:text-white/75"
//               }`}
//             >
//               {tab.label}
//             </button>
//           );
//         })}
//       </div>

//       <div id="movie-section-panel" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
//         {showFilters && (
//           <div className="mt-8 flex flex-wrap justify-end gap-[1vw]">
//             <FilterSelect
//               label="Filter by category"
//               value={category}
//               onChange={setCategory}
//               options={categoryOptions}
//             />
//             <FilterSelect
//               label="Sort by release date"
//               value={order}
//               onChange={setOrder}
//               options={ORDER_OPTIONS}
//             />
//           </div>
//         )}

//         {visibleItems.length === 0 ? (
//           <p className="py-20 text-center text-white/60">
//             {activeItems.length === 0
//               ? "Nothing here yet. Check back soon."
//               : "No titles match this filter. Try a different category."}
//           </p>
//         ) : (
//           <ul
//             className={`mt-[clamp(1.5rem,3vw,3.5rem)] grid gap-x-[2.5vw] gap-y-[clamp(2.5rem,5vw,6rem)] ${gridCols}`}
//           >
//             {visibleItems.map((item) => (
//               <li key={item.id}>
//                 <Card item={item} notified={notified.has(item.id)} onNotify={toggleNotify} />
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </section>
//   );
// };

// export default MovieSection;

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, Bookmark, ChevronDown, Heart } from "lucide-react";
import { useHomePage } from "./HomePageContext";
import { isSaved, subscribeLists, toggleSaved } from "../../utils/listStorage.js";

const TABS = [
  { key: "nowShowing", label: "Now Showing" },
  { key: "comingSoon", label: "Coming Soon" },
  { key: "techEvents", label: "Tech Events" },
  { key: "offers", label: "Offers" },
];
const FILTER_TABS = ["nowShowing", "comingSoon"];

const ORDER_OPTIONS = [
  { value: "", label: "Release Date" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const btnBase = `inline-flex h-[clamp(2.25rem,2.5vw,3rem)] cursor-pointer items-center justify-center rounded-md px-[clamp(1rem,1.6vw,2rem)] text-[clamp(0.7rem,0.8vw,0.95rem)] no-underline transition ${focusRing}`;
const primaryBtn = `${btnBase} border-0 bg-gradient-to-b from-red-600 to-red-800 font-bold uppercase text-white hover:opacity-90`;
const outlineBtn = `${btnBase} border border-red-700 bg-black font-semibold text-white hover:bg-red-700/20`;

const titleClass =
  "mt-[clamp(0.9rem,1.4vw,1.75rem)] truncate text-[clamp(0.95rem,1.2vw,1.4rem)] font-normal uppercase text-white";
const metaClass = "mt-1.5 truncate text-[clamp(0.7rem,0.8vw,0.95rem)] text-white/55";

const nameOf = (item) => item.title || item.name;

const uniqueById = (items) => {
  const seen = new Set();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
};

const toTime = (value) => {
  const time = Date.parse(value);
  return Number.isNaN(time) ? null : time;
};

const toSavedMovie = (item) => ({
  id: item.id,
  slug: item.slug || item.id,
  path: item.path,
  title: nameOf(item),
  poster: item.posterUrl || item.imageUrl,
  language: item.language,
  genre: item.genre,
  isNew: Boolean(item.badge || item.isNew),
});

const SaveButtons = ({ item }) => {
  const read = () => ({
    favourites: isSaved("favourites", item.id),
    wishlist: isSaved("wishlist", item.id),
  });
  const [saved, setSaved] = useState(read);

  useEffect(() => {
    setSaved(read());
    return subscribeLists(() => setSaved(read()));
  }, [item.id]);

  const toggle = (type) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(type, toSavedMovie(item));
  };

  const iconBtn = `flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-black/65 text-white backdrop-blur-sm transition hover:bg-black/85 ${focusRing}`;

  return (
    <div className="absolute right-2 top-2 z-10 flex flex-col gap-2">
      <button
        type="button"
        onClick={toggle("favourites")}
        aria-pressed={saved.favourites}
        aria-label={saved.favourites ? "Remove from favourites" : "Add to favourites"}
        className={iconBtn}
      >
        <Heart
          size={16}
          className={saved.favourites ? "text-red-500" : "text-white"}
          fill={saved.favourites ? "currentColor" : "none"}
        />
      </button>
      <button
        type="button"
        onClick={toggle("wishlist")}
        aria-pressed={saved.wishlist}
        aria-label={saved.wishlist ? "Remove from wishlist" : "Add to wishlist"}
        className={iconBtn}
      >
        <Bookmark
          size={16}
          className={saved.wishlist ? "text-yellow-300" : "text-white"}
          fill={saved.wishlist ? "currentColor" : "none"}
        />
      </button>
    </div>
  );
};

const Poster = ({ item, aspect = "aspect-[0.77]", showSave = false }) => {
  const [failed, setFailed] = useState(false);
  const src = item.posterUrl || item.imageUrl;
  const badge = item.badge || (item.isNew ? "New Release" : "");

  return (
    <div className="relative">
      <Link
        to={item.path ?? "#"}
        aria-label={nameOf(item)}
        className={`relative block overflow-hidden rounded-md bg-gradient-to-br from-zinc-800 to-zinc-950 ${aspect} ${focusRing}`}
      >
        {src && !failed && (
          <img
            src={src}
            alt=""
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        )}
        {badge && (
          <span className="absolute left-0 top-0 bg-red-700 px-2 py-1 text-[clamp(0.6rem,0.7vw,0.8rem)] font-semibold leading-none text-white">
            {badge}
          </span>
        )}
      </Link>
      {showSave && <SaveButtons item={item} />}
    </div>
  );
};

const CardText = ({ item, children }) => (
  <>
    <h3 className={titleClass}>{nameOf(item)}</h3>
    {item.subtitle && <p className={metaClass}>{item.subtitle}</p>}
    {children}
  </>
);

const MovieCard = ({ item }) => (
  <article className="group">
    <Poster item={item} showSave />
    <CardText item={item}>
      {item.language && <p className={metaClass}>{item.language}</p>}
      {item.genre && <p className={metaClass}>{item.genre}</p>}
    </CardText>
    <div className="mt-[clamp(1rem,1.5vw,1.75rem)] flex flex-wrap items-center gap-3">
      <Link to={item.path ?? "#"} className={primaryBtn}>
        {item.actions?.primary || "Book"}
      </Link>
      <Link to={item.path ?? "#"} className={outlineBtn}>
        {item.actions?.secondary || "Read More"}
      </Link>
    </div>
  </article>
);

const ComingSoonCard = ({ item, notified, onNotify }) => (
  <article className="group">
    <Poster item={item} showSave />
    <CardText item={item}>
      {item.language && <p className={metaClass}>{item.language}</p>}
      {item.genre && <p className={metaClass}>{item.genre}</p>}
      {(item.releaseText || item.releaseDate) && (
        <p className={metaClass}>{item.releaseText || `Releasing on ${item.releaseDate}`}</p>
      )}
    </CardText>
    <div className="mt-[clamp(1rem,1.5vw,1.75rem)] flex items-center gap-3">
      <Link to={item.path ?? "#"} className={outlineBtn}>
        {item.actions?.primary || "Read More"}
      </Link>
      <button
        type="button"
        onClick={() => onNotify(item.id)}
        aria-pressed={notified}
        aria-label={`Notify me about ${nameOf(item)}`}
        className={`flex h-[clamp(2.25rem,2.5vw,3rem)] w-[clamp(2.25rem,2.5vw,3rem)] cursor-pointer items-center justify-center rounded-md border border-red-700 text-white transition ${focusRing} ${
          notified ? "bg-red-700" : "bg-black hover:bg-red-700/20"
        }`}
      >
        <Bell size={15} fill={notified ? "currentColor" : "none"} />
      </button>
    </div>
  </article>
);

const EventCard = ({ item }) => (
  <article className="group">
    <Poster item={item} />
    <CardText item={item}>
      {item.eventDate && <p className={metaClass}>{item.eventDate}</p>}
      {item.eventTime && <p className={metaClass}>{item.eventTime}</p>}
      {item.venue && <p className={metaClass}>{item.venue}</p>}
    </CardText>
    <Link to={item.path ?? "#"} className={`${primaryBtn} mt-[clamp(1rem,1.5vw,1.75rem)]`}>
      {item.actions?.primary || "Read More"}
    </Link>
  </article>
);

const OfferCard = ({ item }) => (
  <article className="group">
    <Poster item={item} aspect="aspect-[16/10]" />
    <CardText item={item}>
      {item.validTill && <p className={metaClass}>Valid till {item.validTill}</p>}
    </CardText>
    <Link to={item.path ?? "#"} className={`${primaryBtn} mt-[clamp(1rem,1.5vw,1.75rem)]`}>
      {item.actions?.primary || "Learn more"}
    </Link>
  </article>
);

const CARD_BY_TAB = {
  nowShowing: MovieCard,
  comingSoon: ComingSoonCard,
  techEvents: EventCard,
  offers: OfferCard,
};

const FilterSelect = ({ label, value, onChange, options }) => (
  <div className="relative shrink-0">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={label}
      className={`h-[clamp(2.5rem,2.8vw,3.4rem)] w-[clamp(8rem,11.5vw,14rem)] cursor-pointer appearance-none rounded-sm border border-white/70 bg-black pl-4 pr-10 text-[clamp(0.8rem,0.9vw,1.05rem)] text-white outline-none ${focusRing}`}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    <ChevronDown
      size={16}
      aria-hidden="true"
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white"
    />
  </div>
);

const MovieSection = () => {
  const { homeData } = useHomePage();
  const listing = homeData?.movieListing;

  const [activeTab, setActiveTab] = useState("nowShowing");
  const [category, setCategory] = useState("");
  const [order, setOrder] = useState("");
  const [notified, setNotified] = useState(() => new Set());

  const itemsByTab = useMemo(
    () => ({
      nowShowing:
        listing?.nowShowing?.items ??
        uniqueById([
          ...(listing?.musicStudio?.items ?? []),
          ...(listing?.laughterTherapy?.items ?? []),
        ]),
      comingSoon: listing?.comingSoon?.items ?? [],
      techEvents: listing?.techEvents?.items ?? [],
      offers: listing?.offers?.items ?? listing?.games?.items ?? [],
    }),
    [listing]
  );

  const activeItems = itemsByTab[activeTab];
  const showFilters = FILTER_TABS.includes(activeTab);

  const categoryOptions = useMemo(() => {
    const genres = [...new Set(activeItems.map((item) => item.genre).filter(Boolean))];
    return [{ value: "", label: "Category" }, ...genres.map((g) => ({ value: g, label: g }))];
  }, [activeItems]);

  const visibleItems = useMemo(() => {
    let items =
      showFilters && category ? activeItems.filter((item) => item.genre === category) : activeItems;

    if (showFilters && order) {
      const dir = order === "newest" ? -1 : 1;
      items = [...items].sort((a, b) => {
        const ta = toTime(a.releaseDate);
        const tb = toTime(b.releaseDate);
        return ta === null || tb === null ? 0 : (ta - tb) * dir;
      });
    }
    return items;
  }, [activeItems, category, order, showFilters]);

  const changeTab = (key) => {
    setActiveTab(key);
    setCategory("");
    setOrder("");
  };

  const toggleNotify = (id) =>
    setNotified((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  if (!Object.values(itemsByTab).some((items) => items.length)) return null;

  const Card = CARD_BY_TAB[activeTab];
  const gridCols =
    activeTab === "offers"
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-2 md:grid-cols-3 lg:grid-cols-5";

  return (
    <section
      id="events"
      className="w-full bg-black px-[4vw] pb-24 pt-8 font-['Open_Sans'] text-white"
    >
      <div
        role="tablist"
        aria-label="Event categories"
        className="flex flex-wrap justify-between gap-x-6 border-b-2 border-red-800"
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
              aria-controls="movie-section-panel"
              onClick={() => changeTab(tab.key)}
              className={`-mb-[2px] cursor-pointer border-0 border-b-4 bg-transparent px-1 pb-3 text-[clamp(1.1rem,2.1vw,2.5rem)] font-medium text-white transition-colors ${focusRing} ${
                isActive ? "border-red-600" : "border-transparent hover:text-white/75"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div id="movie-section-panel" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
        {showFilters && (
          <div className="mt-8 flex flex-wrap justify-end gap-[1vw]">
            <FilterSelect
              label="Filter by category"
              value={category}
              onChange={setCategory}
              options={categoryOptions}
            />
            <FilterSelect
              label="Sort by release date"
              value={order}
              onChange={setOrder}
              options={ORDER_OPTIONS}
            />
          </div>
        )}

        {visibleItems.length === 0 ? (
          <p className="py-20 text-center text-white/60">
            {activeItems.length === 0
              ? "Nothing here yet. Check back soon."
              : "No titles match this filter. Try a different category."}
          </p>
        ) : (
          <ul
            className={`mt-[clamp(1.5rem,3vw,3.5rem)] grid gap-x-[2.5vw] gap-y-[clamp(2.5rem,5vw,6rem)] ${gridCols}`}
          >
            {visibleItems.map((item) => (
              <li key={item.id}>
                <Card item={item} notified={notified.has(item.id)} onNotify={toggleNotify} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default MovieSection;