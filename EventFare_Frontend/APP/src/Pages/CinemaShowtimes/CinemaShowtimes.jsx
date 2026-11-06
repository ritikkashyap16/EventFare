import { useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Bookmark,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import {
  FaApple,
  FaFacebookF,
  FaGooglePlay,
  FaInstagram,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { recordBookingTransition, saveShowSelection } from "../FoodDrinksPage/BookingData.js";
import { getCinemaShowtimesPageData } from "./CinemaShowtimes_data.js";
import "./CinemaShowtimes.css";
import csPoster1 from "../../assets/Movieherobg.png";
import csPoster2 from "../../assets/movieheroleft.png";
import csPoster3 from "../../assets/movieheroright.png";
import csPoster4 from "../../assets/mustwatch2.png";
import csPoster5 from "../../assets/mustwatch3.png";
import csPoster6 from "../../assets/Dummyposter2.jpg";

const COMING_SOON_MOVIES = [csPoster1, csPoster2, csPoster3, csPoster4, csPoster5, csPoster6].map(
  (poster, index) => ({
    id: index + 1,
    title: "The Dark Knight",
    genre: "Action, Drama",
    duration: "2h 2m",
    release: "Releases March 15, 2025",
    poster,
  })
);

const SOCIALS = [
  { label: "Facebook", Icon: FaFacebookF, tone: "facebook" },
  { label: "Instagram", Icon: FaInstagram, tone: "instagram" },
  { label: "TikTok", Icon: FaTiktok, tone: "tiktok" },
  { label: "YouTube", Icon: FaYoutube, tone: "youtube" },
  { label: "X", Icon: FaXTwitter, tone: "x" },
];

const formatDate = (value) => {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return { day: "", date: "", month: "" };
  return {
    day: date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
    date: date.toLocaleDateString("en-US", { day: "2-digit" }),
    month: date.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
  };
};

export default function CinemaShowtimes() {
  const navigate = useNavigate();
  const { movieSlug, eventSlug } = useParams();
  const pageData = getCinemaShowtimesPageData(movieSlug, eventSlug);
  const contentSlug = movieSlug ?? eventSlug ?? "f1-the-movie";
  const contentPath = eventSlug ? `/event/${contentSlug}` : `/movie/${contentSlug}`;

  const [selectedDate, setSelectedDate] = useState(pageData.dates[0]?.key ?? "today");
  const [selectedFormatFilter, setSelectedFormatFilter] = useState("all");
  const [selectedCinema, setSelectedCinema] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("Mumbai");
  const [selectedSlot, setSelectedSlot] = useState(null); // { cardId, time }
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [wishlist, setWishlist] = useState(false);

  const dateTrackRef = useRef(null);
  const comingTrackRef = useRef(null);
  const filtersRef = useRef(null);

  const cinemas = useMemo(
    () =>
      pageData.cinemas.filter((cinema) => {
        const is3d = cinema.format.toLowerCase().includes("3d");
        const formatMatch =
          selectedFormatFilter === "all" ||
          (selectedFormatFilter === "3d" ? is3d : !is3d);
        return formatMatch && (!selectedCinema || cinema.name === selectedCinema);
      }),
    [pageData.cinemas, selectedFormatFilter, selectedCinema]
  );

  const cinemaNames = useMemo(
    () => [...new Set(pageData.cinemas.map((cinema) => cinema.name))],
    [pageData.cinemas]
  );

  const moveDate = (offset) => {
    const index = pageData.dates.findIndex((item) => item.key === selectedDate);
    const next = Math.max(0, Math.min(pageData.dates.length - 1, index + offset));
    setSelectedDate(pageData.dates[next].key);
    dateTrackRef.current?.children[next]?.scrollIntoView({
      behavior: "smooth",
      inline: "nearest",
      block: "nearest",
    });
  };

  const continueBooking = (cinema, time) => {
    const dateData = pageData.dates.find((item) => item.key === selectedDate) ?? pageData.dates[0];
    const showSelection = {
      contentSlug,
      eventId: pageData.id,
      eventName: pageData.eventName,
      name: pageData.eventName,
      duration: pageData.duration,
      ageRating: pageData.ageLimit,
      normalRating: {
        average: pageData.rating?.average,
        totalRatings: pageData.rating?.totalRatings,
      },
      imdbRating: pageData.rating?.average,
      selectedDate: dateData.value,
      date: dateData.value,
      selectedTime: time,
      time,
      showtimes: cinema.times,
      event_venue_name: cinema.name,
      event_venue_location_address: cinema.address,
      cinema: cinema.name,
      format: cinema.format,
      location: selectedLocation,
    };

    recordBookingTransition("showtimes", showSelection);
    saveShowSelection(showSelection);
    navigate(`${contentPath}/seat/select`);
  };

  return (
    <div className="cs-page">
      <Navbar />

      <section className="cs-hero">
        <img className="cs-hero-bg" src={pageData.bannerImages?.[0] ?? csPoster1} alt="" aria-hidden="true" />
        <div className="cs-hero-overlay" />

        <div className="cs-container cs-hero-inner">
          <img
            className="cs-hero-poster"
            src={pageData.bannerImages?.[1] ?? csPoster2}
            alt={`${pageData.eventName} poster`}
          />

          <div className="cs-hero-copy">
            <h1>{pageData.eventName}</h1>

            <div className="cs-meta">
              <span>{pageData.duration}</span>
              <i aria-hidden="true" />
              <span>{pageData.ageLimit}</span>
              <i aria-hidden="true" />
              <Star size={20} fill="#fcfc65" stroke="#fcfc65" aria-hidden="true" />
              <span>{pageData.rating?.average}</span>
            </div>

            <p className={`cs-description ${showFullDescription ? "is-full" : ""}`}>{pageData.description}</p>
            <button type="button" className="cs-more" onClick={() => setShowFullDescription((value) => !value)}>
              {showFullDescription ? "Show Less" : "More Details"}
            </button>

            <button type="button" className="cs-wishlist" aria-pressed={wishlist} onClick={() => setWishlist((value) => !value)}>
              <Bookmark size={17} fill="#ffffff" stroke="#ffffff" aria-hidden="true" />
              {wishlist ? "Added to Wishlist" : "Add to Wishlist"}
            </button>
          </div>
        </div>
      </section>

      <main className="cs-container cs-main">
       
        <section className="cs-dates" aria-label="Select show date">
          <button
            type="button"
            className="cs-tool-btn"
            onClick={() => filtersRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
          >
            <SlidersHorizontal size={17} aria-hidden="true" />
            <span>Filters</span>
          </button>

          <button type="button" className="cs-arrow-btn is-first" aria-label="Previous date" onClick={() => moveDate(-1)}>
            <ChevronLeft size={18} />
          </button>

          <div className="cs-date-track" ref={dateTrackRef}>
            {pageData.dates.map((item, index) => {
              const parts = formatDate(item.value);
              return (
                <button
                  type="button"
                  key={item.key}
                  className={`cs-date-btn ${selectedDate === item.key ? "is-active" : ""}`}
                  onClick={() => setSelectedDate(item.key)}
                >
                  {index < 2 ? (
                    <strong>{index === 0 ? "Today" : "Tomorrow"}</strong>
                  ) : (
                    <>
                      <small>{parts.day}</small>
                      <strong>{parts.date}</strong>
                      <small>{parts.month}</small>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          <button type="button" className="cs-arrow-btn" aria-label="Next date" onClick={() => moveDate(1)}>
            <ChevronRight size={18} />
          </button>

          <button type="button" className="cs-tool-btn" onClick={() => moveDate(1)}>
            <CalendarDays size={17} aria-hidden="true" />
            <span>Calendar</span>
          </button>
        </section>

        <section className="cs-filters" ref={filtersRef} aria-label="Cinema filters">
          <label>
            <span>Select location</span>
            <span className="cs-select-wrap">
              <select value={selectedLocation} onChange={(event) => setSelectedLocation(event.target.value)}>
                <option>Mumbai</option>
                <option>Delhi</option>
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </span>
          </label>

          <label>
            <span>Select Cinema</span>
            <span className="cs-select-wrap">
              <select
                value={selectedCinema}
                onChange={(event) => {
                  setSelectedCinema(event.target.value);
                  setSelectedSlot(null);
                }}
              >
                <option value="">Any Cinema</option>
                {cinemaNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </span>
          </label>
        </section>

        <div className="cs-tabs" role="group" aria-label="Format">
          {[
            ["all", "All"],
            ["standard", "Standard"],
            ["3d", "3D"],
          ].map(([key, label]) => (
            <button
              type="button"
              key={key}
              className={selectedFormatFilter === key ? "is-active" : ""}
              aria-pressed={selectedFormatFilter === key}
              onClick={() => {
                setSelectedFormatFilter(key);
                setSelectedSlot(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <section className="cs-cinemas" aria-label="Showtimes">
          {cinemas.length === 0 && <p className="cs-empty">No shows match these filters.</p>}

          {cinemas.map((cinema, index) => {
            const cardId = `${index}-${cinema.name}-${cinema.distance}`;
            const chosenTime = selectedSlot?.cardId === cardId ? selectedSlot.time : null;

            return (
              <div className="cs-cinema-pair" key={cardId}>
                <div className="cs-cinema-head">
                  <div>
                    <h3>{cinema.name}</h3>
                    <p>
                      <MapPin size={18} aria-hidden="true" />
                      <span>{cinema.address}</span>
                    </p>
                  </div>
                  <strong>{cinema.distance.replace(/mi$/i, "Mi")}</strong>
                </div>

                <div className="cs-cinema-show">
                  <h4>{cinema.format}</h4>
                  <p>Reserved seating · Closed caption · Accessibility devices available</p>

                  <div className="cs-slot-row">
                    <div className="cs-slots">
                      {cinema.times.map((time) => (
                        <button
                          type="button"
                          key={time}
                          className={chosenTime === time ? "is-selected" : ""}
                          aria-pressed={chosenTime === time}
                          onClick={() => setSelectedSlot({ cardId, time })}
                        >
                          {time}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="cs-continue"
                      disabled={!chosenTime}
                      onClick={() => continueBooking(cinema, chosenTime)}
                    >
                      Continue
                      <ChevronRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <section className="cs-coming">
          <div className="cs-coming-heading">
            <h2>Coming Soon</h2>
            <button
              type="button"
              onClick={() => comingTrackRef.current?.scrollBy({ left: 380, behavior: "smooth" })}
            >
              View all
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="cs-coming-track" ref={comingTrackRef}>
            {COMING_SOON_MOVIES.map((movie) => (
              <article className="cs-coming-card" key={movie.id}>
                <img src={movie.poster} alt={movie.title} loading="lazy" />
                <div className="cs-coming-details">
                  <div className="cs-coming-title">
                    <strong>{movie.title}</strong>
                    <span>
                      <Clock3 size={12} aria-hidden="true" />
                      {movie.duration}
                    </span>
                  </div>
                  <p>{movie.genre}</p>
                  <small>{movie.release}</small>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <div className="cs-social">
        <div className="cs-container cs-social-inner">
          <div className="cs-social-group">
            <strong>Follow Us On</strong>
            <span className="cs-social-icons">
              {SOCIALS.map(({ label, Icon, tone }) => (
                <span key={label} className={`cs-soc is-${tone}`} role="img" aria-label={label}>
                  <Icon size={11} />
                </span>
              ))}
            </span>
          </div>

          <div className="cs-social-group">
            <strong>Get EventsFare App</strong>
            <span className="cs-store">
              <FaApple size={22} aria-hidden="true" />
              <span>
                <small>Download on the</small>
                App Store
              </span>
            </span>
            <span className="cs-store">
              <FaGooglePlay size={18} aria-hidden="true" />
              <span>
                <small>GET IT ON</small>
                Google Play
              </span>
            </span>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}