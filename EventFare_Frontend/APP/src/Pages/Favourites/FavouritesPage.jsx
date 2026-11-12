import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, User, ChevronDown, Check, Heart, Bookmark, Wallet, LogOut, LogIn } from "lucide-react";
import logo from "../../assets/logo.svg";
import Footer from "../../components/Footer/Footer";
import { getAuthSession, clearAuthSession } from "../../utils/authStorage.js";

// Favourites posters
import javedAliImg from "../../assets/favourites/javed-ali.jpg";
import abhangwariImg from "../../assets/favourites/abhangwari.jpg";
import kishoreImg from "../../assets/favourites/sing-with-kishore.jpg";
import mainShayarImg from "../../assets/favourites/main-shayar.jpg";
import jayaKishoriImg from "../../assets/favourites/jaya-kishori.jpg";
import humareRamImg from "../../assets/favourites/humare-ram.jpg";
import manikMahnaImg from "../../assets/favourites/manik-mahna.jpg";
import chhaavaFavImg from "../../assets/favourites/chhaava-fav.jpg";
import pierpopImg from "../../assets/favourites/pierpop.jpg";
import harshGujralImg from "../../assets/favourites/harsh-gujral.jpg";

import "./FavouritesPage.css";

const FAVOURITE_ITEMS = [
  {
    id: 1,
    slug: "sikandar",
    title: "SIKANDAR",
    category: "Concerts",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: true,
    poster: javedAliImg,
  },
  {
    id: 2,
    slug: "a-minecraft-movie",
    title: "A MINECRAFT MOVIE",
    category: "Events",
    language: "Hindi/English",
    genre: "Animation",
    isNewRelease: true,
    poster: abhangwariImg,
  },
  {
    id: 3,
    slug: "the-diplomat",
    title: "THE DIPLOMAT",
    category: "Concerts",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: kishoreImg,
  },
  {
    id: 4,
    slug: "chhaava",
    title: "CHHAAVA",
    category: "Comedy",
    language: "Hindi",
    genre: "Drama",
    isNewRelease: false,
    poster: mainShayarImg,
  },
  {
    id: 5,
    slug: "one-of-them-days",
    title: "ONE OF THEM DAYS",
    category: "Concerts",
    language: "Hindi/English",
    genre: "Comedy",
    isNewRelease: false,
    poster: jayaKishoriImg,
  },
  // Row 2
  {
    id: 6,
    slug: "sikandar-2",
    movieSlug: "sikandar",
    title: "SIKANDAR",
    category: "Events",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: true,
    poster: humareRamImg,
  },
  {
    id: 7,
    slug: "a-minecraft-movie-2",
    movieSlug: "a-minecraft-movie",
    title: "A MINECRAFT MOVIE",
    category: "Comedy",
    language: "Hindi/English",
    genre: "Animation",
    isNewRelease: true,
    poster: manikMahnaImg,
  },
  {
    id: 8,
    slug: "the-diplomat-2",
    movieSlug: "the-diplomat",
    title: "THE DIPLOMAT",
    category: "Movies",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: chhaavaFavImg,
  },
  {
    id: 9,
    slug: "chhaava-2",
    movieSlug: "chhaava",
    title: "CHHAAVA",
    category: "Events",
    language: "Hindi",
    genre: "Drama",
    isNewRelease: false,
    poster: pierpopImg,
  },
  {
    id: 10,
    slug: "one-of-them-days-2",
    movieSlug: "one-of-them-days",
    title: "ONE OF THEM DAYS",
    category: "Comedy",
    language: "Hindi/English",
    genre: "Comedy",
    isNewRelease: false,
    poster: harshGujralImg,
  },
  // Extra items for "Load more"
  {
    id: 11,
    slug: "sikandar-3",
    movieSlug: "sikandar",
    title: "SIKANDAR",
    category: "Concerts",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: true,
    poster: javedAliImg,
  },
  {
    id: 12,
    slug: "a-minecraft-movie-3",
    movieSlug: "a-minecraft-movie",
    title: "A MINECRAFT MOVIE",
    category: "Events",
    language: "Hindi/English",
    genre: "Animation",
    isNewRelease: true,
    poster: abhangwariImg,
  },
  {
    id: 13,
    slug: "the-diplomat-3",
    movieSlug: "the-diplomat",
    title: "THE DIPLOMAT",
    category: "Concerts",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: kishoreImg,
  },
  {
    id: 14,
    slug: "chhaava-3",
    movieSlug: "chhaava",
    title: "CHHAAVA",
    category: "Comedy",
    language: "Hindi",
    genre: "Drama",
    isNewRelease: false,
    poster: mainShayarImg,
  },
];

const CATEGORIES = ["All Categories", "Movies", "Events", "Concerts", "Comedy"];

export default function FavouritesPage() {
  const navigate = useNavigate();
  const session = getAuthSession();
  const userInitial = (session?.name || session?.fullName || "User")
    .trim()
    .charAt(0)
    .toUpperCase();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [infoOpen, setInfoOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("Category");
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(10);

  const profileRef = useRef(null);
  const categoryRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setCategoryDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/home?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleBook = (item) => {
    const slug = item.movieSlug || item.slug;
    navigate(`/cinema-showtimes?movie=${slug}`);
  };

  const handleReadMore = (item) => {
    const slug = item.movieSlug || item.slug;
    navigate(`/movie/${slug}`);
  };

  const handleLogout = () => {
    clearAuthSession();
    setProfileDropdownOpen(false);
    navigate("/home");
  };

  // Filter items
  const filteredItems = FAVOURITE_ITEMS.filter((item) => {
    if (selectedCategory !== "Category" && selectedCategory !== "All Categories") {
      return item.category.toLowerCase() === selectedCategory.toLowerCase();
    }
    return true;
  });

  const displayedItems = filteredItems.slice(0, visibleCount);

  return (
    <div className="fav-page-root">
      {/* ========================================================
          TOP NAVIGATION BAR (matching reference design)
      ======================================================== */}
      <header className="fav-navbar">
        <div className="fav-nav-left">
          <Link to="/home" className="fav-brand-link">
            <img src={logo} alt="Events Fare" className="fav-brand-logo" />
          </Link>

          {/* White Circular Search Button */}
          <div className="fav-search-container">
            {searchOpen ? (
              <form onSubmit={handleSearchSubmit} className="fav-search-form">
                <input
                  type="text"
                  autoFocus
                  placeholder="Search events, movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => !searchQuery && setSearchOpen(false)}
                  className="fav-search-input"
                />
                <Search size={14} className="fav-search-icon-inside" />
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="fav-search-circle-btn"
              >
                <Search size={15} strokeWidth={2.4} />
              </button>
            )}
          </div>
        </div>

        <nav className="fav-nav-right">
          <Link to="/home" className="fav-nav-link">
            Home
          </Link>
          <Link to="/home" className="fav-nav-link">
            Events
          </Link>
          <Link to="/home" className="fav-nav-link">
            Artist
          </Link>

          {/* Info dropdown */}
          <div
            className="fav-dropdown-wrap"
            onMouseEnter={() => setInfoOpen(true)}
            onMouseLeave={() => setInfoOpen(false)}
          >
            <button
              type="button"
              className="fav-nav-link fav-dropdown-btn"
              onClick={() => setInfoOpen(!infoOpen)}
            >
              <span>Info</span>
              <span className="fav-dropdown-arrow">▾</span>
            </button>

            {infoOpen && (
              <div className="fav-dropdown-menu">
                <Link to="/about" className="fav-dropdown-item" onClick={() => setInfoOpen(false)}>
                  About Us
                </Link>
                <Link to="/terms" className="fav-dropdown-item" onClick={() => setInfoOpen(false)}>
                  Terms & Conditions
                </Link>
              </div>
            )}
          </div>

          {/* User Profile Avatar with Interactive Dropdown */}
          <div className="fav-profile-wrap" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="fav-auth-btn"
              aria-label="Open profile options"
            >
              {!session && <span>Sign in</span>}
              {session ? (
                session.avatar || session.profileImage || session.photoURL ? (
                  <img
                    src={session.avatar || session.profileImage || session.photoURL}
                    alt={session.name || "Profile"}
                    className="fav-avatar-circle"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <div
                    className="fav-avatar-circle"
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
                <div className="fav-avatar-circle">
                  <User size={14} />
                </div>
              )}
            </button>

            {/* Profile Menu Dropdown */}
            {profileDropdownOpen && (
              <div className="fav-profile-dropdown">
                {session && (
                  <div className="fav-profile-dropdown-user">
                    <div className="name">{session.name || session.fullName || "User Account"}</div>
                    <div className="email">{session.email || ""}</div>
                  </div>
                )}
                <div className="fav-profile-dropdown-divider" />
                <button
                  type="button"
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    navigate(session ? "/profile" : "/login");
                  }}
                  className="fav-profile-item"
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
                  className="fav-profile-item active"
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
                  className="fav-profile-item"
                >
                  <Bookmark size={15} />
                  <span>Your Wishlist</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    navigate(session ? "/profile" : "/login", { state: { activePage: "EFWallet" } });
                  }}
                  className="fav-profile-item"
                >
                  <Wallet size={15} />
                  <span>EF Wallet</span>
                </button>
                <div className="fav-profile-dropdown-divider" />
                {session ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="fav-profile-item logout-red"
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
                    className="fav-profile-item signin-green"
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
      <main className="fav-main-container">
        {/* Title & Subtitle */}
        <section className="fav-header-section">
          <h1 className="fav-page-title">Your Favourites</h1>
          <p className="fav-page-subtitle">
            All your favourite movies, events, and concerts. All in one place. Waiting for you to browse!
          </p>

          {/* Category Dropdown Button */}
          <div className="fav-category-wrapper" ref={categoryRef}>
            <button
              type="button"
              onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
              className="fav-category-btn"
            >
              <span>{selectedCategory}</span>
              <ChevronDown size={14} className={`fav-cat-arrow ${categoryDropdownOpen ? "open" : ""}`} />
            </button>

            {categoryDropdownOpen && (
              <div className="fav-category-dropdown">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setCategoryDropdownOpen(false);
                    }}
                    className={`fav-cat-item ${selectedCategory === cat ? "selected" : ""}`}
                  >
                    <span>{cat}</span>
                    {selectedCategory === cat && <Check size={14} className="text-red-500" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 5-Column Movie & Event Grid */}
        <section className="fav-grid">
          {displayedItems.map((item) => (
            <div key={item.id} className="fav-card">
              {/* Poster Wrap */}
              <div
                className="fav-poster-wrap"
                onClick={() => handleReadMore(item)}
              >
                <img
                  src={item.poster}
                  alt={item.title}
                  className="fav-poster-img"
                  loading="lazy"
                />

                {item.isNewRelease && (
                  <div className="fav-new-release-badge">
                    New Release
                  </div>
                )}
              </div>

              {/* Meta */}
              <div className="fav-card-meta">
                <h3
                  className="fav-card-title"
                  onClick={() => handleReadMore(item)}
                  title={item.title}
                >
                  {item.title}
                </h3>
                <div className="fav-card-lang">{item.language}</div>
                <div className="fav-card-genre">{item.genre}</div>
              </div>

              {/* Actions */}
              <div className="fav-card-actions">
                <button
                  type="button"
                  onClick={() => handleBook(item)}
                  className="fav-btn-book"
                >
                  BOOK
                </button>
                <button
                  type="button"
                  onClick={() => handleReadMore(item)}
                  className="fav-btn-readmore"
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* Load more */}
        <section className="fav-load-more-section">
          {visibleCount < filteredItems.length ? (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => Math.min(prev + 5, filteredItems.length))}
              className="fav-load-more-btn"
            >
              Load more
            </button>
          ) : (
            <div className="fav-all-loaded-pill">All favourites loaded</div>
          )}
          <div className="fav-counter-text">
            Showing {Math.min(visibleCount, filteredItems.length)} of 24 movies
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
