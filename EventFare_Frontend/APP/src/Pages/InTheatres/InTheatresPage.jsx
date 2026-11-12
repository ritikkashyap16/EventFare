import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Search, User, SlidersHorizontal, ChevronLeft, ChevronRight, Calendar as CalendarIcon, MapPin, ChevronDown, X, Check, Heart, Bookmark, Wallet, LogOut, LogIn } from "lucide-react";
import logo from "../../assets/logo.svg";
import Footer from "../../components/Footer/Footer";
import { getAuthSession, clearAuthSession } from "../../utils/authStorage.js";

// Movie poster assets
import sikandarImg from "../../assets/movies/sikandar.jpg";
import minecraftImg from "../../assets/movies/minecraft.jpg";
import diplomatImg from "../../assets/movies/the-diplomat.jpg";
import chhaavaImg from "../../assets/movies/chhaava.jpg";
import oneOfThemDaysImg from "../../assets/movies/one-of-them-days.jpg";

import "./InTheatresPage.css";

// 24 Movies Database (10 shown initially in 2 rows of 5 matching screenshot, expandable with "Load more")
const ALL_MOVIES = [
  {
    id: 1,
    slug: "sikandar",
    title: "SIKANDAR",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: true,
    poster: sikandarImg,
  },
  {
    id: 2,
    slug: "a-minecraft-movie",
    title: "A MINECRAFT MOVIE",
    language: "Hindi/English",
    genre: "Animation",
    isNewRelease: true,
    poster: minecraftImg,
  },
  {
    id: 3,
    slug: "the-diplomat",
    title: "THE DIPLOMAT",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: diplomatImg,
  },
  {
    id: 4,
    slug: "chhaava",
    title: "CHHAAVA",
    language: "Hindi",
    genre: "Drama",
    isNewRelease: false,
    poster: chhaavaImg,
  },
  {
    id: 5,
    slug: "one-of-them-days",
    title: "ONE OF THEM DAYS",
    language: "Hindi/English",
    genre: "Comedy",
    isNewRelease: false,
    poster: oneOfThemDaysImg,
  },
  // Row 2 (matching screenshot repeat)
  {
    id: 6,
    slug: "sikandar-2",
    movieSlug: "sikandar",
    title: "SIKANDAR",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: true,
    poster: sikandarImg,
  },
  {
    id: 7,
    slug: "a-minecraft-movie-2",
    movieSlug: "a-minecraft-movie",
    title: "A MINECRAFT MOVIE",
    language: "Hindi/English",
    genre: "Animation",
    isNewRelease: true,
    poster: minecraftImg,
  },
  {
    id: 8,
    slug: "the-diplomat-2",
    movieSlug: "the-diplomat",
    title: "THE DIPLOMAT",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: diplomatImg,
  },
  {
    id: 9,
    slug: "chhaava-2",
    movieSlug: "chhaava",
    title: "CHHAAVA",
    language: "Hindi",
    genre: "Drama",
    isNewRelease: false,
    poster: chhaavaImg,
  },
  {
    id: 10,
    slug: "one-of-them-days-2",
    movieSlug: "one-of-them-days",
    title: "ONE OF THEM DAYS",
    language: "Hindi/English",
    genre: "Comedy",
    isNewRelease: false,
    poster: oneOfThemDaysImg,
  },
  // Extra movies revealed upon "Load more"
  {
    id: 11,
    slug: "sikandar-3",
    movieSlug: "sikandar",
    title: "SIKANDAR",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: true,
    poster: sikandarImg,
  },
  {
    id: 12,
    slug: "a-minecraft-movie-3",
    movieSlug: "a-minecraft-movie",
    title: "A MINECRAFT MOVIE",
    language: "Hindi/English",
    genre: "Animation",
    isNewRelease: true,
    poster: minecraftImg,
  },
  {
    id: 13,
    slug: "the-diplomat-3",
    movieSlug: "the-diplomat",
    title: "THE DIPLOMAT",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: diplomatImg,
  },
  {
    id: 14,
    slug: "chhaava-3",
    movieSlug: "chhaava",
    title: "CHHAAVA",
    language: "Hindi",
    genre: "Drama",
    isNewRelease: false,
    poster: chhaavaImg,
  },
  {
    id: 15,
    slug: "one-of-them-days-3",
    movieSlug: "one-of-them-days",
    title: "ONE OF THEM DAYS",
    language: "Hindi/English",
    genre: "Comedy",
    isNewRelease: false,
    poster: oneOfThemDaysImg,
  },
  {
    id: 16,
    slug: "sikandar-4",
    movieSlug: "sikandar",
    title: "SIKANDAR",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: sikandarImg,
  },
  {
    id: 17,
    slug: "a-minecraft-movie-4",
    movieSlug: "a-minecraft-movie",
    title: "A MINECRAFT MOVIE",
    language: "English",
    genre: "Animation",
    isNewRelease: false,
    poster: minecraftImg,
  },
  {
    id: 18,
    slug: "the-diplomat-4",
    movieSlug: "the-diplomat",
    title: "THE DIPLOMAT",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: diplomatImg,
  },
  {
    id: 19,
    slug: "chhaava-4",
    movieSlug: "chhaava",
    title: "CHHAAVA",
    language: "Hindi",
    genre: "Drama",
    isNewRelease: false,
    poster: chhaavaImg,
  },
  {
    id: 20,
    slug: "one-of-them-days-4",
    movieSlug: "one-of-them-days",
    title: "ONE OF THEM DAYS",
    language: "English",
    genre: "Comedy",
    isNewRelease: false,
    poster: oneOfThemDaysImg,
  },
  {
    id: 21,
    slug: "sikandar-5",
    movieSlug: "sikandar",
    title: "SIKANDAR",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: sikandarImg,
  },
  {
    id: 22,
    slug: "a-minecraft-movie-5",
    movieSlug: "a-minecraft-movie",
    title: "A MINECRAFT MOVIE",
    language: "Hindi/English",
    genre: "Animation",
    isNewRelease: false,
    poster: minecraftImg,
  },
  {
    id: 23,
    slug: "the-diplomat-5",
    movieSlug: "the-diplomat",
    title: "THE DIPLOMAT",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: diplomatImg,
  },
  {
    id: 24,
    slug: "chhaava-5",
    movieSlug: "chhaava",
    title: "CHHAAVA",
    language: "Hindi",
    genre: "Drama",
    isNewRelease: false,
    poster: chhaavaImg,
  },
];

const CITIES = [
  { name: "Mumbai", state: "Maharashtra" },
  { name: "Delhi-NCR", state: "National Capital" },
  { name: "Bengaluru", state: "Karnataka" },
  { name: "Hyderabad", state: "Telangana" },
  { name: "Chandigarh", state: "Punjab" },
  { name: "Ahmedabad", state: "Gujarat" },
  { name: "Chennai", state: "Tamil Nadu" },
  { name: "Kolkata", state: "West Bengal" },
  { name: "Pune", state: "Maharashtra" },
  { name: "Jaipur", state: "Rajasthan" },
  { name: "Lucknow", state: "Uttar Pradesh" },
  { name: "Kochi", state: "Kerala" },
  { name: "Indore", state: "Madhya Pradesh" },
  { name: "Goa", state: "Goa" },
  { name: "Surat", state: "Gujarat" },
  { name: "Nagpur", state: "Maharashtra" },
  { name: "Bhopal", state: "Madhya Pradesh" },
  { name: "Coimbatore", state: "Tamil Nadu" },
  { name: "Visakhapatnam", state: "Andhra Pradesh" },
  { name: "Patna", state: "Bihar" },
];

export default function InTheatresPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const authSession = getAuthSession();
  const userInitial = (authSession?.name || authSession?.fullName || "User")
    .trim()
    .charAt(0)
    .toUpperCase();
  const dateScrollRef = useRef(null);
  const calendarInputRef = useRef(null);
  const locationWrapperRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // States
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [citySearchQuery, setCitySearchQuery] = useState("");

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [infoOpen, setInfoOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (locationWrapperRef.current && !locationWrapperRef.current.contains(e.target)) {
        setCityDropdownOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    clearAuthSession();
    setProfileDropdownOpen(false);
    navigate("/home");
  };

  // Date selection states (defaults matching reference screenshot: THU 10 JUL ... or Today)
  const [selectedDateKey, setSelectedDateKey] = useState("today");

  // Filter Drawer states
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [selectedGenre, setSelectedGenre] = useState(() => searchParams.get("genre") || "All");

  useEffect(() => {
    const g = searchParams.get("genre");
    if (g) setSelectedGenre(g);
  }, [searchParams]);

  // Number of movies to display (starts with 10 matching 2 full rows, expands up to 24)
  const [visibleCount, setVisibleCount] = useState(10);

  // Sample static reference dates matching the screenshot layout
  const dateTabs = [
    { key: "today", type: "simple", label: "Today" },
    { key: "tomorrow", type: "simple", label: "Tomorrow" },
    { key: "thu-10", type: "date", day: "THU", num: "10", month: "JUL" },
    { key: "fri-11", type: "date", day: "FRI", num: "11", month: "JUL" },
    { key: "sat-12", type: "date", day: "SAT", num: "12", month: "JUL" },
    { key: "sun-13", type: "date", day: "SUN", num: "13", month: "JUL" },
    { key: "mon-14", type: "date", day: "MON", num: "14", month: "JUL" },
    { key: "tue-15", type: "date", day: "TUE", num: "15", month: "JUL" },
    { key: "wed-16", type: "date", day: "WED", num: "16", month: "JUL" },
    { key: "thu-17", type: "date", day: "THU", num: "17", month: "JUL" },
    { key: "fri-18", type: "date", day: "FRI", num: "18", month: "JUL" },
  ];

  // Scroll date bar
  const scrollDates = (direction) => {
    if (dateScrollRef.current) {
      dateScrollRef.current.scrollBy({
        left: direction === "left" ? -180 : 180,
        behavior: "smooth",
      });
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/home?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleBook = (movie) => {
    const slug = movie.movieSlug || movie.slug;
    navigate(`/cinema-showtimes?movie=${slug}&city=${encodeURIComponent(selectedCity.name)}`);
  };

  const handleReadMore = (movie) => {
    const slug = movie.movieSlug || movie.slug;
    navigate(`/movie/${slug}`);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 5, ALL_MOVIES.length));
  };

  // Filter cities by search query
  const filteredCities = CITIES.filter(
    (c) =>
      c.name.toLowerCase().includes(citySearchQuery.toLowerCase().trim()) ||
      c.state.toLowerCase().includes(citySearchQuery.toLowerCase().trim())
  );

  // Filter movies
  const filteredMovies = ALL_MOVIES.filter((m) => {
    if (selectedLanguage !== "All") {
      if (!m.language.toLowerCase().includes(selectedLanguage.toLowerCase())) return false;
    }
    if (selectedGenre !== "All") {
      if (!m.genre.toLowerCase().includes(selectedGenre.toLowerCase())) return false;
    }
    return true;
  });

  const displayedMovies = filteredMovies.slice(0, visibleCount);

  return (
    <div className="in-theatres-page">
      {/* ========================================================
          TOP NAVIGATION BAR (matching reference screenshot)
      ======================================================== */}
      <header className="it-navbar">
        <div className="it-nav-left">
          <Link to="/home" className="it-brand-link">
            <img src={logo} alt="Events Fare" className="it-brand-logo" />
          </Link>

          {/* White Circular Search Icon Button */}
          <div className="it-search-container">
            {searchOpen ? (
              <form onSubmit={handleSearchSubmit} className="it-search-form">
                <input
                  type="text"
                  autoFocus
                  placeholder="Search movies, showtimes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => !searchQuery && setSearchOpen(false)}
                  className="it-search-input"
                />
                <Search size={14} className="it-search-icon-inside" />
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search movies"
                className="it-search-circle-btn"
              >
                <Search size={15} strokeWidth={2.4} />
              </button>
            )}
          </div>
        </div>

        <nav className="it-nav-right">
          <Link to="/home" className="it-nav-link">
            Home
          </Link>
          <Link to="/in-theatres" className="it-nav-link active">
            In Theatres
          </Link>
          <Link to="/home#events" className="it-nav-link">
            Events
          </Link>
          <Link to="/home#artists" className="it-nav-link">
            Artist
          </Link>

          {/* Info dropdown */}
          <div
            className="it-dropdown-wrap"
            onMouseEnter={() => setInfoOpen(true)}
            onMouseLeave={() => setInfoOpen(false)}
          >
            <button
              type="button"
              className="it-nav-link it-dropdown-btn"
              onClick={() => setInfoOpen(!infoOpen)}
            >
              <span>Info</span>
              <span className="it-dropdown-arrow">▾</span>
            </button>

            {infoOpen && (
              <div className="it-dropdown-menu">
                <Link to="/about" className="it-dropdown-item" onClick={() => setInfoOpen(false)}>
                  About Us
                </Link>
                <Link to="/terms" className="it-dropdown-item" onClick={() => setInfoOpen(false)}>
                  Terms & Conditions
                </Link>
              </div>
            )}
          </div>

          {/* User Profile Avatar with Interactive Dropdown */}
          <div className="it-profile-wrap" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="it-auth-btn"
              aria-label="Open profile options"
            >
              {!authSession && <span>Sign in</span>}
              {authSession ? (
                authSession.avatar || authSession.profileImage || authSession.photoURL ? (
                  <img
                    src={authSession.avatar || authSession.profileImage || authSession.photoURL}
                    alt={authSession.name || "Profile"}
                    className="it-avatar-circle"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <div
                    className="it-avatar-circle"
                    style={{
                      background: "#deb03b",
                      color: "#000",
                      fontWeight: 700,
                      fontSize: "13px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      textTransform: "uppercase",
                    }}
                  >
                    {userInitial}
                  </div>
                )
              ) : (
                <div className="it-avatar-circle">
                  <User size={14} />
                </div>
              )}
            </button>

            {/* Profile Menu Dropdown */}
            {profileDropdownOpen && (
              <div className="it-profile-dropdown">
                {authSession && (
                  <div className="it-profile-dropdown-user">
                    <div className="name">{authSession.name || authSession.fullName || "User Account"}</div>
                    <div className="email">{authSession.email || ""}</div>
                  </div>
                )}
                <div className="it-profile-dropdown-divider" />
                <button
                  type="button"
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    navigate(authSession ? "/profile" : "/login");
                  }}
                  className="it-profile-item"
                >
                  <User size={15} />
                  <span>My Profile</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    navigate("/favourites");
                  }}
                  className="it-profile-item"
                >
                  <Heart size={15} />
                  <span>Your Favourites</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    navigate("/wishlist");
                  }}
                  className="it-profile-item"
                >
                  <Bookmark size={15} />
                  <span>Your Wishlist</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    navigate(authSession ? "/profile" : "/login", { state: { activePage: "EFWallet" } });
                  }}
                  className="it-profile-item"
                >
                  <Wallet size={15} />
                  <span>EF Wallet</span>
                </button>
                <div className="it-profile-dropdown-divider" />
                {authSession ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="it-profile-item logout-red"
                  >
                    <LogOut size={15} />
                    <span>Log Out</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      navigate("/login");
                    }}
                    className="it-profile-item signin-green"
                  >
                    <LogIn size={15} />
                    <span>Sign In</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </nav>
      </header>

      {/* ========================================================
          MAIN CONTENT AREA
      ======================================================== */}
      <main className="it-main-container">
        {/* ==========================================
            HEADER ROW: Title, Subtitle & Location Box
        ========================================== */}
        <section className="it-header-row">
          <div className="it-header-left">
            <h1 className="it-page-title">In Theatres</h1>
            <p className="it-page-subtitle">
              Movies playing in cinemas near you. Pick a movie to see showtimes and book seats.
            </p>
          </div>

          {/* City / Location Selector Card (matching screenshot top-right) */}
          <div className="it-location-wrapper" ref={locationWrapperRef}>
            <button
              type="button"
              onClick={() => {
                setCityDropdownOpen(!cityDropdownOpen);
                setCitySearchQuery("");
              }}
              className="it-location-card"
            >
              <div className="it-location-pin">
                <MapPin size={18} fill="#ef4444" stroke="#ef4444" />
              </div>
              <div className="it-location-text">
                <span className="it-location-city">{selectedCity.name}</span>
                <span className="it-location-state">{selectedCity.state}</span>
              </div>
              <ChevronDown size={16} className={`it-location-chevron ${cityDropdownOpen ? "open" : ""}`} />
            </button>

            {cityDropdownOpen && (
              <div className="it-location-dropdown">
                {/* Compact City Search Box */}
                <div className="it-city-search-box">
                  <Search size={14} className="it-city-search-icon" />
                  <input
                    type="text"
                    placeholder="Search city..."
                    value={citySearchQuery}
                    onChange={(e) => setCitySearchQuery(e.target.value)}
                    className="it-city-search-input"
                    autoFocus
                  />
                  {citySearchQuery && (
                    <button
                      type="button"
                      onClick={() => setCitySearchQuery("")}
                      className="it-city-search-clear"
                      aria-label="Clear search"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                <div className="it-location-dropdown-header">
                  {citySearchQuery ? "Matching Cities" : "Popular Cities"}
                </div>

                <div className="it-location-cities-list">
                  {filteredCities.length > 0 ? (
                    filteredCities.map((city) => (
                      <button
                        key={city.name}
                        type="button"
                        onClick={() => {
                          setSelectedCity(city);
                          setCityDropdownOpen(false);
                          setCitySearchQuery("");
                        }}
                        className={`it-location-dropdown-item ${selectedCity.name === city.name ? "selected" : ""}`}
                      >
                        <div>
                          <div className="city-title">{city.name}</div>
                          <div className="city-sub">{city.state}</div>
                        </div>
                        {selectedCity.name === city.name && <Check size={16} className="text-red-500" />}
                      </button>
                    ))
                  ) : (
                    <div className="it-no-city-found">
                      No cities found for "{citySearchQuery}"
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ==========================================
            FILTERS & DATE SELECTOR BAR (matching screenshot)
        ========================================== */}
        <section className="it-filters-bar">
          {/* Filters Button */}
          <button
            type="button"
            onClick={() => setFilterModalOpen(true)}
            className={`it-filter-btn ${(selectedLanguage !== "All" || selectedGenre !== "All") ? "active-filter" : ""}`}
          >
            <SlidersHorizontal size={14} />
            <span>Filters</span>
            {(selectedLanguage !== "All" || selectedGenre !== "All") && (
              <span className="it-filter-badge">●</span>
            )}
          </button>

          {/* Previous Date Arrow Button */}
          <button
            type="button"
            onClick={() => scrollDates("left")}
            aria-label="Previous dates"
            className="it-date-arrow-btn"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Scrollable Date Tabs */}
          <div className="it-dates-scroll-track" ref={dateScrollRef}>
            {dateTabs.map((tab) => {
              const isSelected = selectedDateKey === tab.key;
              if (tab.type === "simple") {
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setSelectedDateKey(tab.key)}
                    className={`it-date-tab simple ${isSelected ? "selected" : ""}`}
                  >
                    {tab.label}
                  </button>
                );
              }
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedDateKey(tab.key)}
                  className={`it-date-tab date-pill ${isSelected ? "selected" : ""}`}
                >
                  <span className="it-date-day">{tab.day}</span>
                  <span className="it-date-num">{tab.num}</span>
                  <span className="it-date-month">{tab.month}</span>
                </button>
              );
            })}
          </div>

          {/* Next Date Arrow Button */}
          <button
            type="button"
            onClick={() => scrollDates("right")}
            aria-label="Next dates"
            className="it-date-arrow-btn"
          >
            <ChevronRight size={16} />
          </button>

          {/* Calendar Button */}
          <div className="it-calendar-btn-wrap">
            <button
              type="button"
              onClick={() => calendarInputRef.current?.showPicker ? calendarInputRef.current.showPicker() : calendarInputRef.current?.focus()}
              className="it-calendar-btn"
            >
              <CalendarIcon size={14} />
              <span>Calendar</span>
            </button>
            <input
              type="date"
              ref={calendarInputRef}
              className="it-calendar-hidden-input"
              onChange={(e) => {
                if (e.target.value) {
                  setSelectedDateKey(e.target.value);
                }
              }}
            />
          </div>
        </section>

        {/* ==========================================
            MOVIE GRID (5 Columns matching screenshot)
        ========================================== */}
        <section className="it-movie-grid">
          {displayedMovies.map((movie) => {
            const movieSlug = movie.movieSlug || movie.slug;
            return (
              <div key={movie.id} className="it-movie-card">
                {/* Poster container */}
                <div
                  className="it-poster-wrap"
                  onClick={() => handleReadMore(movie)}
                >
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="it-poster-img"
                    loading="lazy"
                  />

                  {/* "New Release" Pill Badge at Top-Left */}
                  {movie.isNewRelease && (
                    <div className="it-new-release-badge">
                      New Release
                    </div>
                  )}
                </div>

                {/* Details under Poster */}
                <div className="it-movie-meta">
                  <h3
                    className="it-movie-title"
                    onClick={() => handleReadMore(movie)}
                    title={movie.title}
                  >
                    {movie.title}
                  </h3>
                  <div className="it-movie-lang">{movie.language}</div>
                  <div className="it-movie-genre">{movie.genre}</div>
                </div>

                {/* Dual Action Buttons: BOOK & Read More */}
                <div className="it-card-actions">
                  <button
                    type="button"
                    onClick={() => handleBook(movie)}
                    className="it-btn-book"
                  >
                    BOOK
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReadMore(movie)}
                    className="it-btn-readmore"
                  >
                    Read More
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {/* ==========================================
            LOAD MORE & COUNTER SECTION
        ========================================== */}
        <section className="it-load-more-section">
          {visibleCount < filteredMovies.length ? (
            <button
              type="button"
              onClick={handleLoadMore}
              className="it-load-more-btn"
            >
              Load more
            </button>
          ) : (
            <div className="it-all-loaded-pill">All movies loaded</div>
          )}

          <div className="it-movies-counter">
            Showing {Math.min(visibleCount, filteredMovies.length)} of {ALL_MOVIES.length} movies
          </div>
        </section>
      </main>

      {/* ========================================================
          FILTER POPUP MODAL
      ======================================================== */}
      {filterModalOpen && (
        <div className="it-modal-backdrop" onClick={() => setFilterModalOpen(false)}>
          <div className="it-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="it-modal-header">
              <h3 className="it-modal-title">Filter Movies</h3>
              <button
                type="button"
                onClick={() => setFilterModalOpen(false)}
                className="it-modal-close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="it-modal-body">
              {/* Language Section */}
              <div className="it-filter-group">
                <label className="it-filter-label">Language</label>
                <div className="it-filter-chips">
                  {["All", "Hindi", "English", "Tamil", "Telugu"].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLanguage(lang)}
                      className={`it-chip ${selectedLanguage === lang ? "active" : ""}`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Genre Section */}
              <div className="it-filter-group">
                <label className="it-filter-label">Genre</label>
                <div className="it-filter-chips">
                  {["All", "Action", "Animation", "Drama", "Comedy", "Thriller"].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setSelectedGenre(g)}
                      className={`it-chip ${selectedGenre === g ? "active" : ""}`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="it-modal-footer">
              <button
                type="button"
                onClick={() => {
                  setSelectedLanguage("All");
                  setSelectedGenre("All");
                }}
                className="it-btn-reset"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setFilterModalOpen(false)}
                className="it-btn-apply"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          FOOTER (matches exact reference design)
      ======================================================== */}
      <Footer />
    </div>
  );
}
