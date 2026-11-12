import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, User, Heart, Bookmark, Wallet, LogOut, LogIn } from "lucide-react";
import logo from "../../assets/logo.svg";
import { getAuthSession, clearAuthSession } from "../../utils/authStorage.js";
import "./TermsConditions.css";

// SVG Icons matching reference design precisely
const ScrollDocIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#d2e038"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 17V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2z" />
    <path d="M5 8h-2a1.5 1.5 0 0 1 0-3h2" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="9" y1="12" x2="15" y2="12" />
    <path d="M15 17c0 1.1.9 2 2 2h2" />
  </svg>
);

const DocLinesIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#d2e038"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="13" y2="17" />
  </svg>
);

const ShieldIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#d2e038"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const UserIconOutline = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#d2e038"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const ClipboardListIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#d2e038"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    <line x1="9" y1="11" x2="15" y2="11" />
    <line x1="9" y1="15" x2="15" y2="15" />
  </svg>
);

const ProhibitedSlashIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#d2e038"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
  </svg>
);

export default function TermsConditions({ embedded = false }) {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [infoOpen, setInfoOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const authSession = getAuthSession();
  const userInitial = (authSession?.name || authSession?.fullName || "User")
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
    <div className="tc-page-root">
      {/* ========================================================
          TOP NAVIGATION BAR (matching user's reference mockup)
      ======================================================== */}
      {!embedded && (
        <header className="tc-navbar-wrapper">
          <div className="tc-navbar-inner">
            {/* Left: Brand Logo & Circular Search */}
            <div className="tc-nav-left">
              <Link to="/home" className="tc-brand-logo-link">
                <img src={logo} alt="Events Fare" className="tc-brand-logo-img" />
              </Link>

              {/* White Circular Search Button */}
              <div className="tc-search-container">
                {searchOpen ? (
                  <form onSubmit={handleSearchSubmit} className="tc-search-form">
                    <input
                      type="text"
                      autoFocus
                      placeholder="Search events, movies..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onBlur={() => !searchQuery && setSearchOpen(false)}
                      className="tc-search-input"
                    />
                    <Search size={14} className="tc-search-icon-inside" />
                  </form>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    aria-label="Search"
                    className="tc-search-circle-btn"
                  >
                    <Search size={15} strokeWidth={2.4} />
                  </button>
                )}
              </div>
            </div>

            {/* Right: Navigation Links */}
            <nav className="tc-nav-right">
              <Link to="/home" className="tc-nav-link">
                Home
              </Link>
              <Link to="/home" className="tc-nav-link">
                Events
              </Link>
              <Link to="/home" className="tc-nav-link">
                Artist
              </Link>

              {/* Info dropdown */}
              <div
                className="tc-nav-dropdown-wrapper"
                onMouseEnter={() => setInfoOpen(true)}
                onMouseLeave={() => setInfoOpen(false)}
              >
                <button
                  type="button"
                  className="tc-nav-link tc-nav-dropdown-btn"
                  onClick={() => setInfoOpen(!infoOpen)}
                >
                  <span>Info</span>
                  <span className="tc-dropdown-arrow">▾</span>
                </button>

                {infoOpen && (
                  <div className="tc-dropdown-menu">
                    <Link
                      to="/about"
                      className="tc-dropdown-item"
                      onClick={() => setInfoOpen(false)}
                    >
                      About Us
                    </Link>
                    <Link
                      to="/terms"
                      className="tc-dropdown-item active"
                      onClick={() => setInfoOpen(false)}
                    >
                      Terms & Conditions
                    </Link>
                  </div>
                )}
              </div>

              {/* User Profile Avatar with Interactive Dropdown */}
              <div className="tc-profile-wrap" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="tc-auth-btn"
                  aria-label="Open profile options"
                >
                  {!authSession && <span>Sign in</span>}
                  {authSession ? (
                    authSession.avatar || authSession.profileImage || authSession.photoURL ? (
                      <img
                        src={authSession.avatar || authSession.profileImage || authSession.photoURL}
                        alt={authSession.name || "Profile"}
                        className="tc-avatar-circle"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <div
                        className="tc-avatar-circle"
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
                    <div className="tc-avatar-circle">
                      <User size={14} />
                    </div>
                  )}
                </button>

                {/* Profile Menu Dropdown */}
                {profileOpen && (
                  <div className="tc-profile-dropdown">
                    {authSession && (
                      <div className="tc-profile-dropdown-user">
                        <div className="name">{authSession.name || authSession.fullName || "User Account"}</div>
                        <div className="email">{authSession.email || ""}</div>
                      </div>
                    )}
                    <div className="tc-profile-dropdown-divider" />
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate(authSession ? "/profile" : "/login");
                      }}
                      className="tc-profile-item"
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
                      className="tc-profile-item"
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
                      className="tc-profile-item"
                    >
                      <Bookmark size={15} />
                      <span>Your Wishlist</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate(authSession ? "/profile" : "/login", { state: { activePage: "EFWallet" } });
                      }}
                      className="tc-profile-item"
                    >
                      <Wallet size={15} />
                      <span>EF Wallet</span>
                    </button>
                    <div className="tc-profile-dropdown-divider" />
                    {authSession ? (
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="tc-profile-item logout-red"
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
                        className="tc-profile-item signin-green"
                      >
                        <LogIn size={15} />
                        <span>Sign In</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </nav>
          </div>
        </header>
      )}

      {/* ========================================================
          MAIN TERMS & CONDITIONS CONTENT CONTAINER
      ======================================================== */}
      <main className="tc-content-container">
        {/* ==========================================
            HEADER METADATA CARD
        ========================================== */}
        <div className="tc-card tc-header-card">
          <div className="tc-header-top-row">
            <div className="tc-header-title-box">
              <div className="tc-header-icon">
                <ScrollDocIcon />
              </div>
              <div>
                <h1 className="tc-main-heading">Terms & Conditions</h1>
                <p className="tc-sub-heading">EventsFare · Last updated: January 2025</p>
              </div>
            </div>

            <div className="tc-badge-binding">
              <span className="tc-badge-dot">•</span>
              <span>Legally Binding</span>
            </div>
          </div>

          <div className="tc-meta-row">
            <div className="tc-meta-item">
              <span className="tc-meta-label">JURISDICTION</span>
              <span className="tc-meta-value">India</span>
            </div>
            <div className="tc-meta-item">
              <span className="tc-meta-label">ENTITY</span>
              <span className="tc-meta-value">Small Fare Services Pvt. Ltd.</span>
            </div>
            <div className="tc-meta-item">
              <span className="tc-meta-label">OFFICE</span>
              <span className="tc-meta-value">Hyderabad, Telangana 500016</span>
            </div>
            <div className="tc-meta-item">
              <span className="tc-meta-label">SECTIONS</span>
              <span className="tc-meta-value">5 sections</span>
            </div>
          </div>
        </div>

        {/* ==========================================
            SECTION 01: AGREEMENT TO TERMS
        ========================================== */}
        <div className="tc-card tc-section-card">
          <div className="tc-section-header">
            <div className="tc-section-icon">
              <DocLinesIcon />
            </div>
            <h2 className="tc-section-title">
              <span className="tc-section-num">01</span> - Agreement to Terms
            </h2>
          </div>

          <div className="tc-section-body">
            <p>
              These Terms of Use constitute a legally binding agreement made between you,
              whether personally or on behalf of an entity (&ldquo;you&rdquo;) and Small Fare Services
              Private Limited, doing business as EventsFare (&ldquo;EventsFare,&rdquo; &ldquo;we,&rdquo;
              &ldquo;us,&rdquo; or &ldquo;our&rdquo;), concerning your access to and use of the{" "}
              <strong>eventsfare.com</strong> website as well as any other media form,
              media channel, mobile website or mobile application related, linked, or otherwise
              connected thereto (collectively, the &ldquo;Site&rdquo;).
            </p>

            <p>
              We are registered in India and have our registered office at{" "}
              <strong>7-1-458 Ameerpet, Hyderabad, Telangana 500016</strong>. You agree
              that by accessing the Site, you have read, understood, and agreed to be bound by
              all of these Terms of Use.
            </p>

            {/* Olive/Yellow Warning Box */}
            <div className="tc-warning-callout">
              <p>
                If you do not agree with all of these Terms of Use, then you are expressly
                prohibited from using the Site and you must discontinue use immediately.
              </p>
            </div>

            <p>
              Supplemental terms and conditions or documents that may be posted on the Site from
              time to time are hereby expressly incorporated herein by reference. We reserve the
              right, in our sole discretion, to make changes or modifications to these Terms of
              Use at any time and for any reason.
            </p>

            <p>
              All users who are minors in the jurisdiction in which they reside (generally
              under the age of 18) must have the permission of, and be directly supervised by,
              their parent or guardian to use the Site.
            </p>
          </div>
        </div>

        {/* ==========================================
            SECTION 02: INTELLECTUAL PROPERTY RIGHTS
        ========================================== */}
        <div className="tc-card tc-section-card">
          <div className="tc-section-header">
            <div className="tc-section-icon">
              <ShieldIcon />
            </div>
            <h2 className="tc-section-title">
              <span className="tc-section-num">02</span> - Intellectual Property Rights
            </h2>
          </div>

          <div className="tc-section-body">
            <p>
              Unless otherwise indicated, the Site is our proprietary property and all source
              code, databases, functionality, software, website designs, audio, video, text,
              photographs, and graphics on the Site (collectively, the &ldquo;Content&rdquo;) and
              the trademarks, service marks, and logos contained therein (the &ldquo;Marks&rdquo;)
              are owned or controlled by us or licensed to us, and are protected by copyright and
              trademark laws.
            </p>

            <p>
              The Content and the Marks are provided on the Site <strong>&ldquo;AS IS&rdquo;</strong> for
              your information and personal use only. Except as expressly provided in these
              Terms of Use, no part of the Site and no Content or Marks may be copied, reproduced,
              aggregated, republished, uploaded, posted, publicly displayed, encoded,
              translated, transmitted, distributed, sold, licensed, or otherwise exploited for
              any commercial purpose whatsoever, without our express prior written permission.
            </p>

            <p>
              Provided that you are eligible to use the Site, you are granted a{" "}
              <strong>limited license</strong> to access and use the Site and to download or
              print a copy of any portion of the Content to which you have properly gained access
              solely for your personal, non-commercial use. We reserve all rights not expressly
              granted to you in and to the Site, the Content, and the Marks.
            </p>
          </div>
        </div>

        {/* ==========================================
            SECTION 03: USER REPRESENTATIONS
        ========================================== */}
        <div className="tc-card tc-section-card">
          <div className="tc-section-header">
            <div className="tc-section-icon">
              <UserIconOutline />
            </div>
            <h2 className="tc-section-title">
              <span className="tc-section-num">03</span> - User Representations
            </h2>
          </div>

          <div className="tc-section-body">
            <p>By using the Site, you represent and warrant that:</p>

            <div className="tc-chip-list">
              <div className="tc-chip-item">
                <span className="tc-chip-num">1</span>
                <span>All registration information you submit will be true, accurate, current, and complete;</span>
              </div>

              <div className="tc-chip-item">
                <span className="tc-chip-num">2</span>
                <span>You will maintain the accuracy of such information and promptly update it as necessary;</span>
              </div>

              <div className="tc-chip-item">
                <span className="tc-chip-num">3</span>
                <span>You have the legal capacity and you agree to comply with these Terms of Use;</span>
              </div>

              <div className="tc-chip-item">
                <span className="tc-chip-num">4</span>
                <span>You are not a minor in the jurisdiction in which you reside, or if a minor, you have received parental permission to use the Site;</span>
              </div>

              <div className="tc-chip-item">
                <span className="tc-chip-num">5</span>
                <span>You will not access the Site through automated or non-human means, whether through a bot, script, or otherwise;</span>
              </div>

              <div className="tc-chip-item">
                <span className="tc-chip-num">6</span>
                <span>You will not use the Site for any illegal or unauthorized purpose;</span>
              </div>

              <div className="tc-chip-item">
                <span className="tc-chip-num">7</span>
                <span>Your use of the Site will not violate any applicable law or regulation.</span>
              </div>
            </div>

            <p className="tc-mt-4">
              If you provide any information that is untrue, inaccurate, not current, or
              incomplete, we have the right to suspend or terminate your account and refuse any
              and all current or future use of the Site.
            </p>
          </div>
        </div>

        {/* ==========================================
            SECTION 04: USER REGISTRATION
        ========================================== */}
        <div className="tc-card tc-section-card">
          <div className="tc-section-header">
            <div className="tc-section-icon">
              <ClipboardListIcon />
            </div>
            <h2 className="tc-section-title">
              <span className="tc-section-num">04</span> - User Registration
            </h2>
          </div>

          <div className="tc-section-body">
            <p>
              You may be required to register with the Site. You agree to keep your password
              confidential and will be responsible for all use of your account and password.
            </p>

            <p>
              We reserve the right to remove, reclaim, or change a username you select if we
              determine, in our sole discretion, that such username is inappropriate, obscene,
              or otherwise objectionable.
            </p>
          </div>
        </div>

        {/* ==========================================
            SECTION 05: PROHIBITED ACTIVITIES
        ========================================== */}
        <div className="tc-card tc-section-card">
          <div className="tc-section-header">
            <div className="tc-section-icon">
              <ProhibitedSlashIcon />
            </div>
            <h2 className="tc-section-title">
              <span className="tc-section-num">05</span> - Prohibited Activities
            </h2>
          </div>

          <div className="tc-section-body">
            <p>
              You may not access or use the Site for any purpose other than that for which we
              make the Site available. As a user of the Site, you agree not to:
            </p>

            <div className="tc-chip-list">
              <div className="tc-chip-item tc-prohibited-chip">
                <span className="tc-prohibited-x">✕</span>
                <span>Systematically retrieve data or other content from the Site to create or compile a collection, database, or directory without written permission from us.</span>
              </div>

              <div className="tc-chip-item tc-prohibited-chip">
                <span className="tc-prohibited-x">✕</span>
                <span>Trick, defraud, or mislead us and other users, especially in any attempt to learn sensitive account information such as user passwords.</span>
              </div>

              <div className="tc-chip-item tc-prohibited-chip">
                <span className="tc-prohibited-x">✕</span>
                <span>Circumvent, disable, or otherwise interfere with security-related features of the Site.</span>
              </div>

              <div className="tc-chip-item tc-prohibited-chip">
                <span className="tc-prohibited-x">✕</span>
                <span>Disparage, tarnish, or otherwise harm, in our opinion, us and/or the Site.</span>
              </div>

              <div className="tc-chip-item tc-prohibited-chip">
                <span className="tc-prohibited-x">✕</span>
                <span>Use any information obtained from the Site in order to harass, abuse, or harm another person.</span>
              </div>

              <div className="tc-chip-item tc-prohibited-chip">
                <span className="tc-prohibited-x">✕</span>
                <span>Make improper use of our support services or submit false reports of abuse or misconduct.</span>
              </div>

              <div className="tc-chip-item tc-prohibited-chip">
                <span className="tc-prohibited-x">✕</span>
                <span>Use the Site in a manner inconsistent with any applicable laws or regulations.</span>
              </div>

              <div className="tc-chip-item tc-prohibited-chip">
                <span className="tc-prohibited-x">✕</span>
                <span>Upload or transmit viruses, Trojan horses, or other malicious material that interferes with the Site.</span>
              </div>

              <div className="tc-chip-item tc-prohibited-chip">
                <span className="tc-prohibited-x">✕</span>
                <span>Engage in any automated use of the system, such as using scripts to send comments or messages.</span>
              </div>

              <div className="tc-chip-item tc-prohibited-chip">
                <span className="tc-prohibited-x">✕</span>
                <span>Delete the copyright or other proprietary rights notice from any Content.</span>
              </div>

              <div className="tc-chip-item tc-prohibited-chip">
                <span className="tc-prohibited-x">✕</span>
                <span>Attempt to impersonate another user or person or use the username of another user.</span>
              </div>
            </div>
          </div>
        </div>

        {/* ==========================================
            BOTTOM COPYRIGHT NOTICE
        ========================================== */}
        <footer className="tc-bottom-copyright">
          © 2025 EventsFare Pvt. Ltd. All rights reserved · Unauthorized use is prohibited and punishable by law.
        </footer>
      </main>
    </div>
  );
}
