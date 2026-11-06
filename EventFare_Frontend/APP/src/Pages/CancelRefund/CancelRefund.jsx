import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CancelRefund.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

// SVG Icons
const BackArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

const WalletIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d2e038" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>
);

const BankIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d2e038" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18M3 10h18M5 10v11M9 10v11M13 10v11M17 10v11M12 3L2 10h20L12 3z" />
  </svg>
);

const LocationPinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "middle", marginRight: 4 }}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const WarningTriangleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff5555" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const CancelCrossIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8, display: "inline-block", verticalAlign: "middle" }}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// High-fidelity Cancelled Rubber Stamp Graphic SVG matching original reference photo
const CancelledStampGraphic = () => (
  <div className="CancelRefund_all CancelRefund_div" style={{ position: "relative", width: 230, height: 210, display: "flex", alignItems: "center", justifyContent: "center" }}>
    {/* Red Radial Glow */}
    <div className="CancelRefund_all CancelRefund_div"
      style={{
        position: "absolute",
        width: 210,
        height: 210,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(220, 38, 38, 0.4) 0%, rgba(153, 27, 27, 0.15) 50%, rgba(13, 13, 20, 0) 75%)",
        pointerEvents: "none"
      }}
    />

    <svg width="250" height="230" viewBox="0 0 260 240" fill="none" style={{ filter: "drop-shadow(0 8px 20px rgba(220, 38, 38, 0.3))" }}>
      <defs>
        {/* Metallic Red Gradient */}
        <linearGradient id="bannerRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="45%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>

        <linearGradient id="ringRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>

        <path id="circleArcTop" d="M 40 120 A 90 90 0 0 1 220 120" fill="none" />
        <path id="circleArcBottom" d="M 220 120 A 90 90 0 0 1 40 120" fill="none" />
      </defs>

      {/* Outer Circle Ring Group */}
      <circle cx="130" cy="120" r="95" stroke="url(#ringRedGrad)" strokeWidth="6" strokeDasharray="14 3" opacity="0.85" />
      <circle cx="130" cy="120" r="87" stroke="#ef4444" strokeWidth="2.5" opacity="0.9" />
      <circle cx="130" cy="120" r="75" stroke="#991b1b" strokeWidth="2" opacity="0.75" />

      {/* Arched Text Top */}
      <text fill="#ef4444" fontSize="15" fontWeight="900" letterSpacing="4.5" opacity="0.95">
        <textPath href="#circleArcTop" startOffset="50%" textAnchor="middle">
          ★ CANCELLED ★
        </textPath>
      </text>

      {/* Arched Text Bottom */}
      <text fill="#dc2626" fontSize="15" fontWeight="900" letterSpacing="4.5" opacity="0.85">
        <textPath href="#circleArcBottom" startOffset="50%" textAnchor="middle">
          ★ CANCELLED ★
        </textPath>
      </text>

      {/* Center 3D Red Rubber Banner Badge */}
      <g transform="rotate(-15 130 120)">
        {/* 3D Deep Shadow Base */}
        <rect x="18" y="94" width="224" height="54" rx="10" fill="#450a0a" opacity="0.85" />
        <rect x="16" y="92" width="228" height="54" rx="10" fill="#7f1d1d" opacity="0.95" />

        {/* Main Banner Surface */}
        <rect x="14" y="88" width="232" height="54" rx="10" fill="url(#bannerRedGrad)" stroke="#f87171" strokeWidth="1.5" />
        <rect x="18" y="92" width="224" height="46" rx="8" fill="none" stroke="#fca5a5" strokeWidth="1.2" strokeDasharray="5 3" opacity="0.65" />

        {/* "CANCELLED" Main Headline Text */}
        <text
          x="130"
          y="127"
          textAnchor="middle"
          fontFamily="Impact, 'Arial Black', sans-serif"
          fontSize="33"
          fontWeight="900"
          fill="#ffffff"
          letterSpacing="2.8"
          style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.7))" }}
        >
          CANCELLED
        </text>

        {/* Textured Overlay Detail */}
        <circle cx="42" cy="105" r="1.5" fill="#ffffff" opacity="0.3" />
        <circle cx="72" cy="128" r="2" fill="#450a0a" opacity="0.5" />
        <circle cx="162" cy="102" r="1.5" fill="#ffffff" opacity="0.3" />
        <circle cx="212" cy="125" r="2" fill="#450a0a" opacity="0.5" />
      </g>
    </svg>
  </div>
);

export default function CancelRefund({ embedded = false, onConfirm }) {
  const navigate = useNavigate();
  const [selectedPreference, setSelectedPreference] = useState("original"); // "efcash" or "original"
  const [isCancelled, setIsCancelled] = useState(false);

  const handleConfirmCancel = () => {
    setIsCancelled(true);
    if (onConfirm) {
      onConfirm();
      return;
    }
    navigate("/cancellation-success");
  };

  return (
    <div className={`CancelRefund_cancel-refund-page CancelRefund_all CancelRefund_div${embedded ? " CancelRefund_embedded" : ""}`}>
      {!embedded && <Navbar />}

      <main className="CancelRefund_cancel-refund-main-wrapper CancelRefund_all CancelRefund_main">
        {/* Top Header Bar */}
        <div className="CancelRefund_cancel-top-nav CancelRefund_all CancelRefund_div">
          <button className="CancelRefund_btn-back-pill CancelRefund_all CancelRefund_button" onClick={() => navigate(-1)}>
            <BackArrowIcon />
            <span className="CancelRefund_all CancelRefund_span">Back</span>
          </button>
          <span className="CancelRefund_top-subtitle-text CancelRefund_all CancelRefund_span">Review refund details before confirming</span>
        </div>

        {/* 2-Column Main Layout */}
        <div className="CancelRefund_cancel-refund-grid CancelRefund_all CancelRefund_div">

          {/* LEFT COLUMN */}
          <div className="CancelRefund_cancel-left-column CancelRefund_all CancelRefund_div">

            {/* 1. You Will Receive Banner Card */}
            <div className="CancelRefund_refund-banner-card CancelRefund_all CancelRefund_div">
              <div className="banner-left-info CancelRefund_all CancelRefund_div">
                <span className="CancelRefund_banner-sublabel CancelRefund_all CancelRefund_span">You will receive</span>
                <h1 className="CancelRefund_banner-amount-heading CancelRefund_all CancelRefund_h1">₹620</h1>
                <p className="CancelRefund_banner-footer-note CancelRefund_all CancelRefund_p">Refund processed within 3–5 working days</p>
              </div>

              <div className="CancelRefund_partial-refund-badge CancelRefund_all CancelRefund_div">
                <span className="CancelRefund_yellow-dot CancelRefund_all CancelRefund_span">•</span>
                <span className="CancelRefund_all CancelRefund_span">Partial Refund</span>
              </div>
            </div>

            {/* 2. Refund Details Table Card */}
            <div className="CancelRefund_refund-details-card CancelRefund_all CancelRefund_div">
              <h3 className="CancelRefund_card-section-title CancelRefund_all CancelRefund_h3">Refund Details</h3>

              <div className="CancelRefund_details-table-list CancelRefund_all CancelRefund_div">
                <div className="CancelRefund_table-row-item CancelRefund_all CancelRefund_div">
                  <span className="CancelRefund_item-label CancelRefund_all CancelRefund_span">Ticket price</span>
                  <span className="CancelRefund_item-value CancelRefund_font-white CancelRefund_all CancelRefund_span">₹850</span>
                </div>

                <div className="CancelRefund_table-divider CancelRefund_all CancelRefund_div"></div>

                <div className="CancelRefund_table-row-item CancelRefund_all CancelRefund_div">
                  <span className="CancelRefund_item-label CancelRefund_all CancelRefund_span">Convenience fee</span>
                  <span className="CancelRefund_item-value CancelRefund_font-subtle CancelRefund_all CancelRefund_span">-₹50</span>
                </div>

                <div className="CancelRefund_table-divider CancelRefund_all CancelRefund_div"></div>

                <div className="CancelRefund_table-row-item CancelRefund_all CancelRefund_div">
                  <span className="CancelRefund_item-label CancelRefund_all CancelRefund_span">Platform fee</span>
                  <span className="CancelRefund_item-value CancelRefund_font-subtle CancelRefund_all CancelRefund_span">-₹20</span>
                </div>

                <div className="CancelRefund_table-divider CancelRefund_all CancelRefund_div"></div>

                <div className="CancelRefund_table-row-item CancelRefund_all CancelRefund_div">
                  <span className="CancelRefund_item-label CancelRefund_all CancelRefund_span">Cancellation charges</span>
                  <span className="CancelRefund_item-value CancelRefund_font-red CancelRefund_all CancelRefund_span">-₹180</span>
                </div>

                <div className="CancelRefund_table-divider CancelRefund_all CancelRefund_div"></div>

                <div className="CancelRefund_table-row-item CancelRefund_final-total-row CancelRefund_all CancelRefund_div">
                  <span className="CancelRefund_final-label CancelRefund_all CancelRefund_span">Final Refund</span>
                  <span className="CancelRefund_final-value CancelRefund_all CancelRefund_span">₹620</span>
                </div>
              </div>
            </div>

            {/* 3. Refund Preference Card */}
            <div className="CancelRefund_refund-preference-card CancelRefund_all CancelRefund_div">
              <h3 className="CancelRefund_card-section-title CancelRefund_all CancelRefund_h3">Refund Preference</h3>

              <div className="CancelRefund_preference-options-group CancelRefund_all CancelRefund_div">
                {/* Option 1: EF Cash */}
                <div
                  className={`CancelRefund_preference-card-option ${selectedPreference === "efcash" ? "CancelRefund_selected" : ""} CancelRefund_all CancelRefund_div`}
                  onClick={() => setSelectedPreference("efcash")}
                >
                  <div className="CancelRefund_option-icon-box CancelRefund_all CancelRefund_div">
                    <WalletIcon />
                  </div>

                  <div className="CancelRefund_option-text-info CancelRefund_all CancelRefund_div">
                    <h4 className="CancelRefund_all CancelRefund_h4">Refund to EF Cash</h4>
                    <p className="CancelRefund_all CancelRefund_p">Credited immediately for future purchases</p>
                  </div>

                  
                  <div className="CancelRefund_radio-indicator">
                    <span
                      className={`CancelRefund_active-radio-outer ${
                        selectedPreference === "efcash"
                          ? "CancelRefund_radio-selected"
                          : "CancelRefund_radio-unselected"
                      }`}
                    >
                      {selectedPreference === "efcash" && (
                        <span className="CancelRefund_active-radio-inner" />
                      )}
                    </span>
                  </div>

                </div>

                {/* Option 2: Original Payment */}
                <div
                  className={`CancelRefund_preference-card-option ${selectedPreference === "original" ? "CancelRefund_selected" : ""} CancelRefund_all CancelRefund_div`}
                  onClick={() => setSelectedPreference("original")}
                >
                  <div className="CancelRefund_option-icon-box CancelRefund_all CancelRefund_div">
                    <BankIcon />
                  </div>

                  <div className="CancelRefund_option-text-info CancelRefund_all CancelRefund_div">
                    <h4 className="CancelRefund_yellow-title CancelRefund_all CancelRefund_h4">Refund to Original Payment</h4>
                    <p className="CancelRefund_all CancelRefund_p">Amount refunded within 7–10 working days</p>
                  </div>

        
                  <div className="CancelRefund_radio-indicator">
                    <span
                      className={`CancelRefund_active-radio-outer ${
                        selectedPreference === "original"
                          ? "CancelRefund_radio-selected"
                          : "CancelRefund_radio-unselected"
                      }`}
                    >
                      {selectedPreference === "original" && (
                        <span className="CancelRefund_active-radio-inner" />
                      )}
                    </span>
                  </div>

                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN (Sidebar) */}
          <div className="CancelRefund_cancel-right-column CancelRefund_all CancelRefund_div">

            {/* 1. Event & Booking Info Card */}
            <div className="CancelRefund_event-info-card CancelRefund_all CancelRefund_div">
              <div className="CancelRefund_cancelled-graphic-wrap CancelRefund_all CancelRefund_div">
                <CancelledStampGraphic />
              </div>

              <div className="CancelRefund_event-card-body CancelRefund_all CancelRefund_div">
                <h3 className="CancelRefund_event-title-heading CancelRefund_all CancelRefund_h3">Samay Raina: Unfiltered</h3>
                <p className="CancelRefund_event-meta-datetime CancelRefund_all CancelRefund_p">03 July 2025 · 5 PM – 7 PM</p>
                <p className="CancelRefund_event-venue-location CancelRefund_all CancelRefund_p">
                  <LocationPinIcon /> JLN Stadium, Delhi
                </p>
              </div>

              <div className="CancelRefund_booking-id-footer-strip CancelRefund_all CancelRefund_div">
                <span className="CancelRefund_bid-label CancelRefund_all CancelRefund_span">Booking ID</span>
                <span className="CancelRefund_bid-value CancelRefund_all CancelRefund_span">EF-20250703</span>
              </div>
            </div>

            {/* 2. Irreversible Warning Card */}
            <div className="CancelRefund_warning-notice-card CancelRefund_all CancelRefund_div">
              <div className="CancelRefund_warning-card-header CancelRefund_all CancelRefund_div">
                <WarningTriangleIcon />
                <span className="CancelRefund_all CancelRefund_span">Warning</span>
              </div>
              <p className="CancelRefund_warning-card-text CancelRefund_all CancelRefund_p">
                This action is irreversible. Once cancelled, your tickets cannot be recovered and you will be charged a cancellation fee of <strong className="CancelRefund_all CancelRefund_strong">₹180</strong>.
              </p>
            </div>

            {/* 3. Confirm Cancellation Action Button */}
            <button
              className={`CancelRefund_btn-confirm-cancel ${isCancelled ? "CancelRefund_disabled" : ""} CancelRefund_all CancelRefund_button`}
              onClick={handleConfirmCancel}
              CancelRefund_disabled={isCancelled}
            >
              <CancelCrossIcon />
              <span className="CancelRefund_all CancelRefund_span">{isCancelled ? "Cancellation Requested" : "Confirm Cancellation"}</span>
            </button>

          </div>

        </div>
      </main>

      {!embedded && <Footer />}
    </div>
  );
}

