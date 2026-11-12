import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, User, ChevronDown, Check, Heart, Bookmark, Wallet, LogOut, LogIn } from "lucide-react";
import logo from "../../assets/logo.svg";
import Footer from "../../components/Footer/Footer";
import { getAuthSession, clearAuthSession } from "../../utils/authStorage.js";

// Movie poster assets for Wishlist
import sikandarImg from "../../assets/movies/sikandar.jpg";
import minecraftImg from "../../assets/movies/minecraft.jpg";
import diplomatImg from "../../assets/movies/the-diplomat.jpg";
import chhaavaImg from "../../assets/movies/chhaava.jpg";
import oneOfThemDaysImg from "../../assets/movies/one-of-them-days.jpg";

import "./WishlistPage.css";

const WISHLIST_ITEMS = [
  {
    id: 1,
    slug: "sikandar",
    title: "SIKANDAR",
    category: "Movies",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: true,
    poster: sikandarImg,
  },
  {
    id: 2,
    slug: "a-minecraft-movie",
    title: "A MINECRAFT MOVIE",
    category: "Movies",
    language: "Hindi/English",
    genre: "Animation",
    isNewRelease: true,
    poster: minecraftImg,
  },
  {
    id: 3,
    slug: "the-diplomat",
    title: "THE DIPLOMAT",
    category: "Movies",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: diplomatImg,
  },
  {
    id: 4,
    slug: "chhaava",
    title: "CHHAAVA",
    category: "Movies",
    language: "Hindi",
    genre: "Drama",
    isNewRelease: false,
    poster: chhaavaImg,
  },
  {
    id: 5,
    slug: "one-of-them-days",
    title: "ONE OF THEM DAYS",
    category: "Movies",
    language: "Hindi/English",
    genre: "Comedy",
    isNewRelease: false,
    poster: oneOfThemDaysImg,
  },
  // Row 2
  {
    id: 6,
    slug: "sikandar-2",
    movieSlug: "sikandar",
    title: "SIKANDAR",
    category: "Movies",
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
    category: "Movies",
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
    category: "Movies",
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
    category: "Movies",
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
    category: "Movies",
    language: "Hindi/English",
    genre: "Comedy",
    isNewRelease: false,
    poster: oneOfThemDaysImg,
  },
  // Extra items for "Load more"
  {
    id: 11,
    slug: "sikandar-3",
    movieSlug: "sikandar",
    title: "SIKANDAR",
    category: "Movies",
    language: "Hindi",
    genre: "Action Movie",
    isNewRelease: false,
    poster: sikandarImg,
  },
  {
    id: 12,
    slug: "a-minecraft-movie-3",
    movieSlug: "a-minecraft-movie",
    title: "A MINECRAFT MOVIE",
    category: "Movies",
    language: "Hindi/English",
    genre: "Animation",
    isNewRelease: false,
    poster: minecraftImg,
  },
];

const CATEGORIES = ["All Categories", "Movies", "Events", "Concerts", "Comedy"];

export default function WishlistPage() {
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
  const filteredItems = WISHLIST_ITEMS.filter((item) => {
    if (selectedCategory !== "Category" && selectedCategory !== "All Categories") {
      return item.category.toLowerCase() === selectedCategory.toLowerCase();
    }
    return true;
  });

  const displayedItems = filteredItems.slice(0, visibleCount);

  return (
    <div className="wish-page-root">
      {/* ========================================================
          TOP NAVIGATION BAR (matching reference design)
      ======================================================== */}
      <header className="wish-navbar">
        <div className="wish-nav-left">
          <Link to="/home" className="wish-brand-link">
            <img src={logo} alt="Events Fare" className="wish-brand-logo" />
          </Link>

          {/* White Circular Search Button */}
          <div className="wish-search-container">
            {searchOpen ? (
              <form onSubmit={handleSearchSubmit} className="wish-search-form">
                <input
                  type="text"
                  autoFocus
                  placeholder="Search events, movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => !searchQuery && setSearchOpen(false)}
                  className="wish-search-input"
                />
                <Search size={14} className="wish-search-icon-inside" />
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="wish-search-circle-btn"
              >
                <Search size={15} strokeWidth={2.4} />
              </button>
            )}
          </div>
        </div>

        <nav className="wish-nav-right">
          <Link to="/home" className="wish-nav-link">
            Home
          </Link>
          <Link to="/home" className="wish-nav-link">
            Events
          </Link>
          <Link to="/home" className="wish-nav-link">
            Artist
          </Link>

          {/* Info dropdown */}
          <div
            className="wish-dropdown-wrap"
            onMouseEnter={() => setInfoOpen(true)}
            onMouseLeave={() => setInfoOpen(false)}
          >
            <button
              type="button"
              className="wish-nav-link wish-dropdown-btn"
              onClick={() => setInfoOpen(!infoOpen)}
            >
              <span>Info</span>
              <span className="wish-dropdown-arrow">▾</span>
            </button>

            {infoOpen && (
              <div className="wish-dropdown-menu">
                <Link to="/about" className="wish-dropdown-item" onClick={() => setInfoOpen(false)}>
                  About Us
                </Link>
                <Link to="/terms" className="wish-dropdown-item" onClick={() => setInfoOpen(false)}>
                  Terms & Conditions
                </Link>
              </div>
            )}
          </div>

          {/* User Profile Avatar with Interactive Dropdown */}
          <div className="wish-profile-wrap" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="wish-auth-btn"
              aria-label="Open profile options"
            >
              {!session && <span>Sign in</span>}
              {session ? (
                session.avatar || session.profileImage || session.photoURL ? (
                  <img
                    src={session.avatar || session.profileImage || session.photoURL}
                    alt={session.name || "Profile"}
                    className="wish-avatar-circle"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <div
                    className="wish-avatar-circle"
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
                <div className="wish-avatar-circle">
                  <User size={14} />
                </div>
              )}
            </button>

            {/* Profile Menu Dropdown */}
            {profileDropdownOpen && (
              <div className="wish-profile-dropdown">
                {session && (
                  <div className="wish-profile-dropdown-user">
                    <div className="name">{session.name || session.fullName || "User Account"}</div>
                    <div className="email">{session.email || ""}</div>
                  </div>
                )}
                <div className="wish-profile-dropdown-divider" />
                <button
                  type="button"
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    navigate(session ? "/profile" : "/login");
                  }}
                  className="wish-profile-item"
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
                  className="wish-profile-item"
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
                  className="wish-profile-item active"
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
                  className="wish-profile-item"
                >
                  <Wallet size={15} />
                  <span>EF Wallet</span>
                </button>
                <div className="wish-profile-dropdown-divider" />
                {session ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="wish-profile-item logout-red"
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
                    className="wish-profile-item signin-green"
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
      <main className="wish-main-container">
        {/* Title & Subtitle */}
        <section className="wish-header-section">
          <h1 className="wish-page-title">Your Wishlist</h1>
          <p className="wish-page-subtitle">
            All your saved movies, events, and concerts. All in one place. Waiting for you to browse!
          </p>

          {/* Category Dropdown Button */}
          <div className="wish-category-wrapper" ref={categoryRef}>
            <button
              type="button"
              onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
              className="wish-category-btn"
            >
              <span>{selectedCategory}</span>
              <ChevronDown size={14} className={`wish-cat-arrow ${categoryDropdownOpen ? "open" : ""}`} />
            </button>

            {categoryDropdownOpen && (
              <div className="wish-category-dropdown">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setCategoryDropdownOpen(false);
                    }}
                    className={`wish-cat-item ${selectedCategory === cat ? "selected" : ""}`}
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
        <section className="wish-grid">
          {displayedItems.map((item) => (
            <div key={item.id} className="wish-card">
              {/* Poster Wrap */}
              <div
                className="wish-poster-wrap"
                onClick={() => handleReadMore(item)}
              >
                <img
                  src={item.poster}
                  alt={item.title}
                  className="wish-poster-img"
                  loading="lazy"
                />

                {item.isNewRelease && (
                  <div className="wish-new-release-badge">
                    New Release
                  </div>
                )}
              </div>

              {/* Meta */}
              <div className="wish-card-meta">
                <h3
                  className="wish-card-title"
                  onClick={() => handleReadMore(item)}
                  title={item.title}
                >
                  {item.title}
                </h3>
                <div className="wish-card-lang">{item.language}</div>
                <div className="wish-card-genre">{item.genre}</div>
              </div>

              {/* Actions */}
              <div className="wish-card-actions">
                <button
                  type="button"
                  onClick={() => handleBook(item)}
                  className="wish-btn-book"
                >
                  BOOK
                </button>
                <button
                  type="button"
                  onClick={() => handleReadMore(item)}
                  className="wish-btn-readmore"
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* Load more */}
        <section className="wish-load-more-section">
          {visibleCount < filteredItems.length ? (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => Math.min(prev + 5, filteredItems.length))}
              className="wish-load-more-btn"
            >
              Load more
            </button>
          ) : (
            <div className="wish-all-loaded-pill">All wishlist items loaded</div>
          )}
          <div className="wish-counter-text">
            Showing {Math.min(visibleCount, filteredItems.length)} of 24 movies
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
