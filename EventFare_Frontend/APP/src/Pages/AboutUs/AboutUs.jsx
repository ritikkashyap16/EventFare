import React, { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Calendar,
  Megaphone,
  Target,
  Star,
  Zap,
  Ticket,
  Users,
  Heart,
  Bookmark,
  Wallet,
  LogOut,
  LogIn,
  Infinity as InfinityIcon,
  ArrowUpRight,
  Play,
  Search,
  User,
} from "lucide-react";
import Footer from "../../components/Footer/Footer";
import { getAuthSession, clearAuthSession } from "../../utils/authStorage.js";
import logo from "../../assets/logo.svg";

export default function AboutUs() {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const session = getAuthSession();
  const userInitial = (session?.name || session?.fullName || "User")
    .trim()
    .charAt(0)
    .toUpperCase();

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    clearAuthSession();
    setProfileOpen(false);
    navigate("/home");
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/home?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white font-sans selection:bg-yellow-400 selection:text-black overflow-x-hidden">
      {/* ========================================================
          TOP NAVIGATION BAR
      ======================================================== */}
      <header className="relative z-50 w-full bg-[#050508]/80 backdrop-blur-md border-b border-zinc-900/60">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Left: Logo & Search */}
          <div className="flex items-center gap-5">
            <Link to="/home" className="flex items-center">
              <img src={logo} alt="Events Fare" className="h-6 w-auto object-contain" />
            </Link>

            {/* Circular Search Icon */}
            <div className="relative flex items-center">
              {searchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center">
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search events, movies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onBlur={() => !searchQuery && setSearchOpen(false)}
                    className="w-48 sm:w-64 bg-zinc-900/90 text-xs text-white rounded-full pl-9 pr-4 py-2 border border-zinc-700 outline-none focus:border-yellow-400 transition"
                  />
                  <Search size={14} className="absolute left-3 text-zinc-400 pointer-events-none" />
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search"
                  className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black hover:bg-zinc-200 transition cursor-pointer shadow-sm"
                >
                  <Search size={15} strokeWidth={2.5} />
                </button>
              )}
            </div>
          </div>

          {/* Right Navigation Links */}
          <nav className="flex items-center gap-6 sm:gap-8 text-xs sm:text-sm font-medium text-zinc-300">
            <Link to="/home" className="hover:text-white transition">
              Home
            </Link>
            <Link to="/home" className="hover:text-white transition">
              Events
            </Link>
            <Link to="/home" className="hover:text-white transition">
              Artist
            </Link>
            <div className="relative group cursor-pointer flex items-center gap-1 hover:text-white transition">
              <span>Info</span>
              <span className="text-[10px] leading-none">▾</span>
              {/* Dropdown */}
              <div className="absolute top-full right-0 mt-2 w-36 bg-zinc-900 border border-zinc-800 rounded-lg py-2 shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition">
                <Link to="/about" className="block px-4 py-1.5 text-xs text-white hover:bg-zinc-800">
                  About Us
                </Link>
                <Link to="/terms" className="block px-4 py-1.5 text-xs text-zinc-400 hover:text-white hover:bg-zinc-800">
                  Terms & Conditions
                </Link>
              </div>
            </div>

            {/* Profile Menu Container */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                aria-label="Open profile"
                className="flex items-center gap-2 text-zinc-300 hover:text-white transition cursor-pointer"
              >
                {!session && <span className="hidden sm:inline">Sign in</span>}
                {session ? (
                  session.avatar || session.profileImage || session.photoURL ? (
                    <img
                      src={session.avatar || session.profileImage || session.photoURL}
                      alt={session.name || "Profile"}
                      className="w-8 h-8 rounded-full object-cover border border-zinc-700"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-[#deb03b] text-black font-bold text-sm flex items-center justify-center shadow-sm select-none uppercase">
                      {userInitial}
                    </div>
                  )
                ) : (
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-300 hover:text-white hover:border-zinc-500 transition">
                    <User size={15} />
                  </div>
                )}
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-3 w-56 bg-[#141117] border border-[#2c2230] rounded-xl shadow-2xl py-2 z-50 text-white animate-in fade-in slide-in-from-top-2 duration-150">
                  {session && (
                    <div className="px-4 py-2 border-b border-[#231b26]">
                      <div className="font-semibold text-sm text-white truncate">
                        {session.name || session.fullName || "User Account"}
                      </div>
                      {session.email && (
                        <div className="text-xs text-zinc-400 truncate mt-0.5">
                          {session.email}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="py-1">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate(session ? "/profile" : "/login");
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-zinc-300 hover:text-white hover:bg-[#231926] flex items-center gap-3 transition cursor-pointer"
                    >
                      <User size={15} />
                      <span>My Profile</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/favourites");
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-zinc-300 hover:text-white hover:bg-[#231926] flex items-center gap-3 transition cursor-pointer"
                    >
                      <Heart size={15} />
                      <span>Your Favourites</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/wishlist");
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-zinc-300 hover:text-white hover:bg-[#231926] flex items-center gap-3 transition cursor-pointer"
                    >
                      <Bookmark size={15} />
                      <span>Your Wishlist</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate(session ? "/profile" : "/login", { state: { activePage: "EFWallet" } });
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-zinc-300 hover:text-white hover:bg-[#231926] flex items-center gap-3 transition cursor-pointer"
                    >
                      <Wallet size={15} />
                      <span>EF Wallet</span>
                    </button>
                  </div>

                  <div className="border-t border-[#231b26] pt-1">
                    {session ? (
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full px-4 py-2 text-left text-sm text-red-400 hover:text-red-300 hover:bg-[#2e141a] flex items-center gap-3 transition cursor-pointer"
                      >
                        <LogOut size={15} />
                        <span>Log Out</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          navigate("/login");
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-emerald-400 hover:text-emerald-300 hover:bg-[#12281e] flex items-center gap-3 transition cursor-pointer"
                      >
                        <LogIn size={15} />
                        <span>Sign In</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* ========================================================
          HERO SECTION (With Full Background Image)
      ======================================================== */}
      <section className="relative w-full pt-20 sm:pt-28 pb-28 sm:pb-36 overflow-hidden bg-black flex items-center">
        {/* Full Hero Background Graphic */}
        <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
          <img
            src="/images/about-hero-bg.jpg"
            alt="Hero Background"
            className="w-full h-full object-cover object-right-bottom"
          />
          {/* Subtle gradient on small screens to guarantee 100% text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent sm:hidden" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-xl">
            {/* Main Headline */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.08]">
              We make every <br />
              <span className="text-[#ffff40]">moment count.</span>
            </h1>

            {/* Subheading */}
            <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-lg">
              EventsFare is a gateway to unforgettable experiences. Connecting passionate organizers
              with people who live for great events.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate("/home")}
                className="inline-flex items-center justify-center gap-2.5 bg-[#deb03b] hover:bg-[#e8ba44] text-black font-bold text-sm px-6 py-3.5 rounded-xl transition shadow-md cursor-pointer active:scale-[0.98]"
              >
                <Play size={15} strokeWidth={2.4} fill="none" className="text-black" />
                <span>Explore Events</span>
              </button>

              <button
                type="button"
                onClick={() => navigate("/home")}
                className="inline-flex items-center justify-center gap-2 bg-[#0d0d12]/90 hover:bg-zinc-900/90 border border-zinc-700/80 hover:border-zinc-500 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition cursor-pointer backdrop-blur-sm active:scale-[0.98]"
              >
                <span>For Organizers</span>
                <ArrowUpRight size={16} strokeWidth={2.2} className="text-white" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          STATS SECTION (4 Clean Dark Cards)
      ======================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 mt-8 sm:mt-12 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl py-6 px-4 text-center hover:border-zinc-700 transition">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">2M+</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium mt-1">Tickets Sold</p>
          </div>

          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl py-6 px-4 text-center hover:border-zinc-700 transition">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">50K+</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium mt-1">Events Hosted</p>
          </div>

          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl py-6 px-4 text-center hover:border-zinc-700 transition">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">500+</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium mt-1">Cities Covered</p>
          </div>

          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl py-6 px-4 text-center hover:border-zinc-700 transition">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">98%</h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium mt-1">Satisfaction Rate</p>
          </div>
        </div>
      </section>

      {/* ========================================================
          OUR MISSION & OUR VISION
      ======================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Our Mission */}
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:border-zinc-700 transition">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                Our Mission
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-[#ffff33] mb-5 leading-snug">
                Simplify. Connect. <br />
                Celebrate.
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                At EventsFare, our mission is to simplify event planning and discovery — making
                memorable experiences accessible to everyone. We empower organizers with intuitive
                tools and connect attendees to a vibrant world of events, fostering community and
                joy through shared moments.
              </p>
            </div>
          </div>

          {/* Our Vision */}
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:border-zinc-700 transition">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                Our Vision
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-[#ffff33] mb-5 leading-snug">
                A world full of shared <br />
                moments.
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                We envision a world where every great event finds its perfect audience. EventsFare
                strives to be the most trusted and loved events platform — where discovery is
                effortless, booking is seamless, and every experience creates a lasting memory worth
                cherishing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          COMMUNITY CALLOUT BANNER
      ======================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 mb-20">
        <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl p-6 sm:px-8 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-5 hover:border-zinc-700 transition">
          <p className="text-white text-sm sm:text-base font-medium leading-relaxed text-center sm:text-left">
            EventsFare brings{" "}
            <span className="text-[#ffff33] font-bold">organizers</span> and{" "}
            <span className="text-[#ffff33] font-bold">users</span> together to discover{" "}
            <span className="text-[#ffff33] font-bold">unforgettable moments.</span>
          </p>

          <button
            type="button"
            onClick={() => navigate("/home")}
            className="inline-flex items-center gap-1.5 bg-[#e5b348] hover:bg-[#f5c358] text-black font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl whitespace-nowrap transition cursor-pointer shadow-sm shrink-0"
          >
            <span>Get Started</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </section>

      {/* ========================================================
          WHO WE SERVE SECTION (3 Vertical Cards with Photos)
      ======================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 mb-24">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-center mb-10">
          Who We Serve
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Organizers */}
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl p-7 flex flex-col items-center hover:border-zinc-700 transition">
            <span className="text-[10px] font-bold tracking-wider text-[#ffff33] uppercase mb-1.5">
              BUILT TO EMPOWER CREATORS
            </span>
            <h3 className="text-2xl font-extrabold text-white mb-5">Organizers</h3>

            {/* Avatar Photo */}
            <div className="w-16 h-16 rounded-full overflow-hidden border border-zinc-700/80 mb-6 shadow-md">
              <img
                src="/images/about-organizer.png"
                alt="Organizers"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Features */}
            <div className="w-full space-y-3.5 pt-2">
              <div className="flex items-center gap-3 text-zinc-300 text-xs sm:text-[13px]">
                <Calendar size={15} className="text-[#ffff33] shrink-0" />
                <span>Easy event creation & management</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300 text-xs sm:text-[13px]">
                <Megaphone size={15} className="text-[#ffff33] shrink-0" />
                <span>Powerful promotional tools</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300 text-xs sm:text-[13px]">
                <Target size={15} className="text-[#ffff33] shrink-0" />
                <span>Trusted audience engagement</span>
              </div>
            </div>
          </div>

          {/* Card 2: Users */}
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl p-7 flex flex-col items-center hover:border-zinc-700 transition">
            <span className="text-[10px] font-bold tracking-wider text-[#ffff33] uppercase mb-1.5">
              BUILT FOR EXPERIENCE SEEKERS
            </span>
            <h3 className="text-2xl font-extrabold text-white mb-5">Users</h3>

            {/* Avatar Photo */}
            <div className="w-16 h-16 rounded-full overflow-hidden border border-zinc-700/80 mb-6 shadow-md">
              <img
                src="/images/about-user.png"
                alt="Users"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Features */}
            <div className="w-full space-y-3.5 pt-2">
              <div className="flex items-center gap-3 text-zinc-300 text-xs sm:text-[13px]">
                <Star size={15} className="text-[#ffff33] shrink-0" />
                <span>Personalized recommendations</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300 text-xs sm:text-[13px]">
                <Zap size={15} className="text-[#ffff33] shrink-0" />
                <span>Seamless booking & payment</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300 text-xs sm:text-[13px]">
                <Ticket size={15} className="text-[#ffff33] shrink-0" />
                <span>Tickets always at your fingertip</span>
              </div>
            </div>
          </div>

          {/* Card 3: Together */}
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl p-7 flex flex-col items-center hover:border-zinc-700 transition">
            <span className="text-[10px] font-bold tracking-wider text-[#ffff33] uppercase mb-1.5">
              WHERE IT ALL COMES TOGETHER
            </span>
            <h3 className="text-2xl font-extrabold text-white mb-5">Together</h3>

            {/* Avatar Photo */}
            <div className="w-16 h-16 rounded-full overflow-hidden border border-zinc-700/80 mb-6 shadow-md">
              <img
                src="/images/about-together.png"
                alt="Together"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Features */}
            <div className="w-full space-y-3.5 pt-2">
              <div className="flex items-center gap-3 text-zinc-300 text-xs sm:text-[13px]">
                <Users size={15} className="text-[#ffff33] shrink-0" />
                <span>A trusted, growing community</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300 text-xs sm:text-[13px]">
                <Heart size={15} className="text-[#ffff33] shrink-0" />
                <span>Engagement & honest feedback</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300 text-xs sm:text-[13px]">
                <InfinityIcon size={15} className="text-[#ffff33] shrink-0" />
                <span>Memories that last forever</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          OUR VALUES SECTION (6 Clean Dark Cards)
      ======================================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 mb-24">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-left mb-8">
          Our Values
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {/* Value 1: Speed */}
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl p-6 text-left hover:border-zinc-700 transition">
            <h4 className="text-base sm:text-lg font-bold text-white mb-2">Speed</h4>
            <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed">
              Lightning-fast booking, from discovery to confirmation in seconds.
            </p>
          </div>

          {/* Value 2: Trust */}
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl p-6 text-left hover:border-zinc-700 transition">
            <h4 className="text-base sm:text-lg font-bold text-white mb-2">Trust</h4>
            <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed">
              Secure payments, verified events, and transparent policies every step.
            </p>
          </div>

          {/* Value 3: Delight */}
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl p-6 text-left hover:border-zinc-700 transition">
            <h4 className="text-base sm:text-lg font-bold text-white mb-2">Delight</h4>
            <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed">
              Beautiful, intuitive experiences that make you look forward to every event.
            </p>
          </div>

          {/* Value 4: Accessibility */}
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl p-6 text-left hover:border-zinc-700 transition">
            <h4 className="text-base sm:text-lg font-bold text-white mb-2">Accessibility</h4>
            <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed">
              Great events for everyone across cities, budgets, and interests.
            </p>
          </div>

          {/* Value 5: Growth */}
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl p-6 text-left hover:border-zinc-700 transition">
            <h4 className="text-base sm:text-lg font-bold text-white mb-2">Growth</h4>
            <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed">
              Empowering organizers to grow their reach and revenue effortlessly.
            </p>
          </div>

          {/* Value 6: Excellence */}
          <div className="bg-[#0c0c11] border border-zinc-800/80 rounded-2xl p-6 text-left hover:border-zinc-700 transition">
            <h4 className="text-base sm:text-lg font-bold text-white mb-2">Excellence</h4>
            <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed">
              Setting the standard for event discovery, booking, and experience.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          FOOTER (With Theater Seats Background)
      ======================================================== */}
      <Footer />
    </div>
  );
}
