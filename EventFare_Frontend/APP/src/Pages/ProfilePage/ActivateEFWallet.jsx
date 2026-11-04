import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { User, Calendar, Clock, Tag, ShieldCheck, Lock, ArrowRight, Loader2 } from "lucide-react";
import logo from "../../assets/logo.svg";
import walletBoxImg from "../../assets/wallet-box-illustration.png";
import { getAuthSession, setWalletActivated } from "../../utils/authStorage.js";
import "./ActivateEFWallet.css";

// SVG Icon for Coin with Arrow Up (First Intro Feature)
const CoinArrowUpIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 16V8" />
    <path d="m8.5 11.5 3.5-3.5 3.5 3.5" />
  </svg>
);

// SVG Icon for PAN Card / ID (Consent Step Feature)
const PanCardIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="16" rx="3" />
    <line x1="7" y1="8" x2="11" y2="8" />
    <line x1="7" y1="12" x2="17" y2="12" />
    <line x1="7" y1="16" x2="14" y2="16" />
  </svg>
);

export default function ActivateEFWallet() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const session = getAuthSession();

  // Current Step: "intro" -> "consent" -> "details" -> "verifying" -> "success" -> "failed"
  const stepParam = searchParams.get("step");
  const initialStep = ["intro", "consent", "details", "verifying", "success", "failed"].includes(stepParam)
    ? stepParam
    : "intro";
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [consentChecked, setConsentChecked] = useState(true);
  const [infoOpen, setInfoOpen] = useState(false);

  // Form State for "details" step (matching exact reference screenshot)
  const [panNumber, setPanNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Verification timer when reaching "verifying" step
  useEffect(() => {
    if (currentStep === "verifying") {
      const isPreview = searchParams.get("preview") === "true";
      if (isPreview) return; // In preview mode, stay on verifying screen for inspection

      const shouldFail =
        searchParams.get("fail") === "true" ||
        panNumber.toUpperCase().includes("FAIL") ||
        panNumber === "ABCDE0000F";

      const timer = setTimeout(() => {
        if (shouldFail) {
          setCurrentStep("failed");
        } else {
          setWalletActivated(session, true);
          setCurrentStep("success");
        }
      }, 3500);

      return () => clearTimeout(timer);
    }
  }, [currentStep, session, searchParams, panNumber]);

  const handlePanChange = (e) => {
    const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
    setPanNumber(val);
    setErrorMsg("");
  };

  const handleDobChange = (e) => {
    // Auto-format as DD-MM-YYYY
    let raw = e.target.value.replace(/[^0-9]/g, "").slice(0, 8);
    let formatted = raw;
    if (raw.length > 4) {
      formatted = `${raw.slice(0, 2)}-${raw.slice(2, 4)}-${raw.slice(4)}`;
    } else if (raw.length > 2) {
      formatted = `${raw.slice(0, 2)}-${raw.slice(2)}`;
    }
    setDob(formatted);
    setErrorMsg("");
  };

  const handleCompleteActivation = (e) => {
    e.preventDefault();
    if (panNumber.length !== 10) {
      setErrorMsg("Please enter a valid 10-character PAN number (e.g. ABCDE1234F)");
      return;
    }
    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name as printed on your PAN card");
      return;
    }
    if (dob.length !== 10) {
      setErrorMsg("Please enter your date of birth in DD-MM-YYYY format");
      return;
    }

    setErrorMsg("");
    setCurrentStep("verifying");
  };

  const handleGoToWallet = () => {
    navigate("/profile", { state: { activePage: "EFWallet" } });
  };

  return (
    <div className="wallet-act-page">
      {/* ========================================================
          TOP NAVIGATION BAR (matching reference design)
      ======================================================== */}
      <header className="wallet-act-nav">
        <div className="wallet-act-nav-left">
          <Link to="/home">
            <img src={logo} alt="Events Fare" className="wallet-act-logo" />
          </Link>
        </div>

        <nav className="wallet-act-nav-right">
          <Link to="/home" className="wallet-act-nav-link">
            Home
          </Link>
          <Link to="/home" className="wallet-act-nav-link">
            Events
          </Link>
          <Link to="/home" className="wallet-act-nav-link">
            Artist
          </Link>

          {/* Info dropdown */}
          <div
            className="wallet-act-dropdown-wrap"
            onMouseEnter={() => setInfoOpen(true)}
            onMouseLeave={() => setInfoOpen(false)}
          >
            <button
              type="button"
              className="wallet-act-nav-link wallet-act-dropdown-btn"
              onClick={() => setInfoOpen(!infoOpen)}
            >
              <span>Info</span>
              <span style={{ fontSize: "10px", marginTop: "1px" }}>▾</span>
            </button>

            {infoOpen && (
              <div className="wallet-act-dropdown-menu">
                <Link
                  to="/about"
                  className="wallet-act-dropdown-item"
                  onClick={() => setInfoOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  to="/terms"
                  className="wallet-act-dropdown-item"
                  onClick={() => setInfoOpen(false)}
                >
                  Terms & Conditions
                </Link>
              </div>
            )}
          </div>

          {/* User profile avatar (matches reference design: circular avatar icon) */}
          <Link to="/profile" className="wallet-act-avatar-circle" title="Go to Profile">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="11" fill="#ffffff" />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 11.5c1.79 0 3.25-1.46 3.25-3.25S13.79 5 12 5s-3.25 1.46-3.25 3.25S10.21 11.5 12 11.5zm0 2.25c-2.42 0-7.25 1.22-7.25 3.65V19h14.5v-1.6c0-2.43-4.83-3.65-7.25-3.65z"
                fill="#070507"
              />
            </svg>
          </Link>
        </nav>
      </header>

      {/* ========================================================
          MAIN ACTIVATION CONTENT
      ======================================================== */}
      <main className="wallet-act-main">
        {/* ==========================================
            STEPPER (Visible only for Intro, Consent, Details)
            Hidden during Verifying and Success screens
        ========================================== */}
        {["intro", "consent", "details"].includes(currentStep) && (
          <div className="wallet-act-stepper">
            {/* Step 1: Intro */}
            <div className="wallet-act-step-item">
              <div
                className={`wallet-act-step-dot ${
                  currentStep === "intro" ? "active-red" : "active-gold"
                }`}
              />
              <span
                className={`wallet-act-step-label ${
                  currentStep === "intro" ? "white" : "gold"
                }`}
              >
                Intro
              </span>
            </div>

            {/* Line 1 */}
            <div
              className={`wallet-act-step-line ${
                currentStep === "intro" ? "purple" : "gold"
              }`}
            />

            {/* Step 2: Consent */}
            <div className="wallet-act-step-item">
              <div
                className={`wallet-act-step-dot ${
                  currentStep === "intro"
                    ? "inactive-gray"
                    : currentStep === "consent"
                    ? "active-red"
                    : "active-gold"
                }`}
              />
              <span
                className={`wallet-act-step-label ${
                  currentStep === "intro"
                    ? "gray"
                    : currentStep === "consent"
                    ? "white"
                    : "gold"
                }`}
              >
                Consent
              </span>
            </div>

            {/* Line 2 */}
            <div
              className={`wallet-act-step-line ${
                currentStep === "details" ? "gold" : "purple"
              }`}
            />

            {/* Step 3: Enter Details */}
            <div className="wallet-act-step-item">
              <div
                className={`wallet-act-step-dot ${
                  currentStep === "details" ? "active-red" : "inactive-gray"
                }`}
              />
              <span
                className={`wallet-act-step-label ${
                  currentStep === "details" ? "white" : "gray"
                }`}
              >
                Enter Details
              </span>
            </div>
          </div>
        )}

        {/* ========================================================
            SCREEN 1: INTRO ("EF Coins Wallet") - MATCHING INTRO IMAGE
        ======================================================== */}
        {currentStep === "intro" && (
          <div className="wallet-act-grid">
            {/* Left Column: Heading, Subheading, 3 Features & CTA */}
            <div className="wallet-act-left-col">
              <h1 className="wallet-act-heading">EF Coins Wallet</h1>
              <p className="wallet-act-subheading">
                Earn coins on every booking. Redeem anytime.
              </p>

              <div className="wallet-act-features-list">
                {/* Feature 1 */}
                <div className="wallet-act-feature-item">
                  <div className="wallet-act-feature-icon-box">
                    <CoinArrowUpIcon />
                  </div>
                  <div>
                    <h3 className="wallet-act-feature-title">
                      Earn coins on every booking
                    </h3>
                    <p className="wallet-act-feature-desc">
                      Automatically collect EF Coins each time you book a ticket.
                    </p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="wallet-act-feature-item">
                  <div className="wallet-act-feature-icon-box">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h3 className="wallet-act-feature-title">
                      Coins that never go to waste
                    </h3>
                    <p className="wallet-act-feature-desc">
                      Your EF Coins are safely stored and ready for your next booking.
                    </p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="wallet-act-feature-item">
                  <div className="wallet-act-feature-icon-box">
                    <Tag size={19} />
                  </div>
                  <div>
                    <h3 className="wallet-act-feature-title">
                      Redeem for instant discounts
                    </h3>
                    <p className="wallet-act-feature-desc">
                      Use your EF Coins to get discounts on future bookings.
                    </p>
                  </div>
                </div>
              </div>

              {/* Main CTA Button */}
              <button
                type="button"
                onClick={() => setCurrentStep("consent")}
                className="wallet-act-intro-btn"
              >
                Activate & start earning
              </button>
            </div>

            {/* Right Column: 3D Wallet Illustration */}
            <div className="wallet-act-illustration-wrap">
              <img
                src={walletBoxImg}
                alt="EF Coins Wallet"
                className="wallet-act-illustration-img"
              />
            </div>
          </div>
        )}

        {/* ========================================================
            SCREEN 2: CONSENT ("Activate your EF Wallet")
        ======================================================== */}
        {currentStep === "consent" && (
          <div className="wallet-act-grid consent-step">
            {/* Left Column: Heading, Subtitle & 4 PAN Requirements */}
            <div className="wallet-act-left-col">
              <h1 className="wallet-act-heading">
                Activate your EF<br />Wallet
              </h1>
              <p className="wallet-act-subheading">
                Complete a quick PAN verification to unlock full wallet features.
              </p>

              <div className="wallet-act-features-list">
                {/* Feature 1 */}
                <div className="wallet-act-feature-item">
                  <div className="wallet-act-feature-icon-box">
                    <PanCardIcon />
                  </div>
                  <div>
                    <h3 className="wallet-act-feature-title">PAN number</h3>
                    <p className="wallet-act-feature-desc">10-character PAN card number</p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="wallet-act-feature-item">
                  <div className="wallet-act-feature-icon-box">
                    <User size={19} />
                  </div>
                  <div>
                    <h3 className="wallet-act-feature-title">Full name</h3>
                    <p className="wallet-act-feature-desc">Exactly as printed on your PAN card</p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="wallet-act-feature-item">
                  <div className="wallet-act-feature-icon-box">
                    <Calendar size={19} />
                  </div>
                  <div>
                    <h3 className="wallet-act-feature-title">Date of birth</h3>
                    <p className="wallet-act-feature-desc">As per your PAN card records</p>
                  </div>
                </div>

                {/* Feature 4 */}
                <div className="wallet-act-feature-item">
                  <div className="wallet-act-feature-icon-box">
                    <Clock size={19} />
                  </div>
                  <div>
                    <h3 className="wallet-act-feature-title">Instant verification</h3>
                    <p className="wallet-act-feature-desc">Usually takes a few seconds</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: "Before you start" Card */}
            <div className="wallet-act-right-col">
              <div className="wallet-act-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                  <h2 className="wallet-act-card-title" style={{ margin: 0 }}>
                    Before you start
                  </h2>
                  <button
                    type="button"
                    onClick={() => setCurrentStep("intro")}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#8c8c9e",
                      fontSize: "12px",
                      cursor: "pointer",
                    }}
                  >
                    ← Back to Intro
                  </button>
                </div>

                <div
                  className="wallet-act-consent-block"
                  onClick={() => setConsentChecked(!consentChecked)}
                >
                  <div className={`wallet-act-custom-checkbox ${consentChecked ? "checked" : ""}`}>
                    {consentChecked && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="wallet-act-consent-text">
                      I authorise EF Coin to verify my PAN details with the Income Tax Department database for KYC purposes as required by RBI guidelines.
                    </p>
                    <Link
                      to="/terms"
                      className="wallet-act-privacy-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Privacy policy
                    </Link>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!consentChecked}
                  onClick={() => setCurrentStep("details")}
                  className={`wallet-act-primary-btn ${consentChecked ? "enabled" : "disabled"}`}
                >
                  Start PAN verification
                </button>

                <p className="wallet-act-note">Button enables once the box is ticked.</p>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            SCREEN 3: ENTER DETAILS ("Enter your PAN details")
            EXACT SAME AS UPLOADED REFERENCE IMAGE
        ======================================================== */}
        {currentStep === "details" && (
          <div className="wallet-act-grid details-step">
            {/* Left Column: Form Section */}
            <div className="wallet-act-left-col">
              <h1 className="wallet-act-heading">
                Enter your PAN<br />details
              </h1>
              <p className="wallet-act-subheading">
                Make sure every detail matches your PAN card exactly. Mismatches will cause verification to fail.
              </p>

              {errorMsg && (
                <div
                  style={{
                    background: "#2e1215",
                    border: "1px solid #7f1d1d",
                    color: "#f87171",
                    padding: "12px 16px",
                    borderRadius: "10px",
                    fontSize: "13px",
                    marginBottom: "20px",
                  }}
                >
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleCompleteActivation} className="wallet-act-details-form">
                {/* 1. PAN Number */}
                <div className="wallet-act-input-group">
                  <label className="wallet-act-input-label">PAN number</label>
                  <input
                    type="text"
                    placeholder="ABCD1234EF"
                    value={panNumber}
                    onChange={handlePanChange}
                    maxLength={10}
                    autoFocus
                    className="wallet-act-input-control"
                    style={{ textTransform: "uppercase", letterSpacing: "1px" }}
                  />
                  <span className="wallet-act-input-helper">
                    Format: 5 letters, 4 digits, 1 letter (e.g. ABCDE1234F)
                  </span>
                </div>

                {/* 2-Column Row for Full Name & Date of Birth */}
                <div className="wallet-act-form-row">
                  {/* Full Name */}
                  <div className="wallet-act-input-group" style={{ marginBottom: 0 }}>
                    <label className="wallet-act-input-label">Full name (as on PAN)</label>
                    <input
                      type="text"
                      placeholder="e.g. Jane Doe"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setErrorMsg("");
                      }}
                      className="wallet-act-input-control"
                    />
                    <span className="wallet-act-input-helper">
                      Use the exact name printed on your PAN card
                    </span>
                  </div>

                  {/* Date of Birth */}
                  <div className="wallet-act-input-group" style={{ marginBottom: 0 }}>
                    <label className="wallet-act-input-label">Date of birth</label>
                    <input
                      type="text"
                      placeholder="DD-MM-YYYY"
                      value={dob}
                      onChange={handleDobChange}
                      maxLength={10}
                      className="wallet-act-input-control"
                    />
                    <span className="wallet-act-input-helper">
                      Must match the date on your PAN card
                    </span>
                  </div>
                </div>

                {/* Action Buttons: Verify PAN & Back to Consent */}
                <div style={{ display: "flex", alignItems: "center", gap: "20px", marginTop: "12px" }}>
                  <button
                    type="submit"
                    className="wallet-act-verify-btn"
                  >
                    Verify PAN
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentStep("consent")}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#8c8c9e",
                      fontSize: "13px",
                      cursor: "pointer",
                      paddingTop: "20px",
                    }}
                  >
                    ← Back to Consent
                  </button>
                </div>
              </form>
            </div>

            {/* Right Column: 2 Info Cards (matching reference image) */}
            <div className="wallet-act-right-col">
              <div className="wallet-act-right-info-stack">
                {/* Card 1: Privacy / Security */}
                <div className="wallet-act-info-card with-icon">
                  <Lock size={20} className="wallet-act-lock-icon" />
                  <p className="wallet-act-info-text">
                    EF Coins only uses this data for verification. It is not shared with any third-party services.
                  </p>
                </div>

                {/* Card 2: Guidance note */}
                <div className="wallet-act-info-card">
                  <h4 className="wallet-act-info-title">Where to find these</h4>
                  <p className="wallet-act-info-text">
                    All three details are printed on the front of your PAN card.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            SCREEN 4: VERIFYING DETAILS SCREEN (EXACT SAME AS REFERENCE IMAGE)
        ======================================================== */}
        {currentStep === "verifying" && (
          <div className="wallet-act-verifying-screen">
            <div className="wallet-act-verifying-spinner" aria-label="Verifying details" />
            <h1 className="wallet-act-verifying-title">Verifying your details</h1>
            <p className="wallet-act-verifying-desc">
              This usually takes a few seconds. Please keep this page open.
            </p>
          </div>
        )}

        {/* ========================================================
            SCREEN 5: ACTIVATED SUCCESS STATE (MATCHING REFERENCE IMAGE)
        ======================================================== */}
        {currentStep === "success" && (
          <div className="wallet-act-success-screen">
            {/* Green Circular Checkmark Icon */}
            <div className="wallet-act-success-check-circle" aria-label="Wallet activated">
              <svg width="68" height="68" viewBox="0 0 68 68" fill="none">
                <circle
                  cx="34"
                  cy="34"
                  r="30"
                  stroke="#4ade80"
                  strokeWidth="4.5"
                />
                <path
                  d="M22 34.5L30 42.5L46 26.5"
                  stroke="#4ade80"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Heading */}
            <h1 className="wallet-act-success-title">EF Wallet activated!</h1>

            {/* Subtitle */}
            <p className="wallet-act-success-subtitle">
              You're all set to earn coins on every booking you make.
            </p>

            {/* Primary Gold Action Button: "Book & start earning" */}
            <button
              type="button"
              onClick={() => navigate("/home")}
              className="wallet-act-success-btn"
            >
              Book & start earning
            </button>

            {/* Secondary Text Link: "or go to my wallet" */}
            <button
              type="button"
              onClick={handleGoToWallet}
              className="wallet-act-wallet-link"
            >
              or go to my wallet
            </button>
          </div>
        )}

        {/* ========================================================
            SCREEN 6: VERIFICATION FAILED STATE (MATCHING REFERENCE IMAGE)
        ======================================================== */}
        {currentStep === "failed" && (
          <div className="wallet-act-failed-screen">
            {/* Red Circular Cross Icon */}
            <div className="wallet-act-failed-cross-circle" aria-label="Verification failed">
              <svg width="68" height="68" viewBox="0 0 68 68" fill="none">
                <circle
                  cx="34"
                  cy="34"
                  r="30"
                  stroke="#e11d48"
                  strokeWidth="4.5"
                />
                <path
                  d="M24 24L44 44M44 24L24 44"
                  stroke="#e11d48"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Heading */}
            <h1 className="wallet-act-failed-title">Verification failed</h1>

            {/* Subtitle */}
            <p className="wallet-act-failed-subtitle">
              We couldn't verify these details. Check that your PAN, name and date of birth match your card exactly, then try again.
            </p>

            {/* Primary Action Button: "Retry verification" */}
            <button
              type="button"
              onClick={() => setCurrentStep("details")}
              className="wallet-act-retry-btn"
            >
              Retry verification
            </button>

            {/* Support Link: "Need help? Contact support" */}
            <div className="wallet-act-failed-support">
              <span className="wallet-act-help-text">Need help?</span>
              <button
                type="button"
                onClick={() => navigate("/profile", { state: { activePage: "Help" } })}
                className="wallet-act-support-link"
              >
                Contact support
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
