import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

// SVG Illustration: Torn Ticket Stub with Glowing Embers
const TornTicketIllustration = () => (
  <svg width="200" height="120" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Left Main Ticket */}
    <g filter="url(#glow-left)">
      <path
        d="M20 25C20 20.5817 23.5817 17 28 17H110L106 23L110 29L105 35L110 41L106 47L110 53L105 59L110 65L106 71L110 77L105 83L110 89L106 95L110 101H28C23.5817 101 20 97.4183 20 93V25Z"
        fill="#1c161a"
        stroke="#3a222c"
        strokeWidth="1.5"
      />
      {/* Top Red Header Bar */}
      <path
        d="M23 20H102V31H23V20Z"
        fill="#ef4444"
      />
      {/* Skeleton Text Lines */}
      <rect x="32" y="44" width="55" height="5" rx="2.5" fill="#3f2b35" />
      <rect x="32" y="54" width="40" height="4" rx="2" fill="#32222b" />
      {/* Small Gold Button Pill */}
      <rect x="32" y="70" width="28" height="9" rx="3" fill="#eab308" fillOpacity="0.8" />
    </g>

    {/* Right Torn Stub */}
    <g filter="url(#glow-right)">
      <path
        d="M125 24L130 30L125 36L130 42L125 48L130 54L125 60L130 66L125 72L130 78L125 84L130 90L125 96L130 102L125 108H155C159.418 108 163 104.418 163 100V32C163 27.5817 159.418 24 155 24H125Z"
        fill="#1c161a"
        stroke="#3a222c"
        strokeWidth="1.5"
      />
      {/* Top Red Header */}
      <path
        d="M130 27H160V38H130V27Z"
        fill="#ef4444"
      />
      {/* Barcode Lines */}
      <rect x="135" y="72" width="2" height="16" fill="#583544" />
      <rect x="139" y="72" width="4" height="16" fill="#583544" />
      <rect x="145" y="72" width="2" height="16" fill="#583544" />
      <rect x="149" y="72" width="3" height="16" fill="#583544" />
      <rect x="154" y="72" width="2" height="16" fill="#583544" />
    </g>

    {/* Floating Ember Particles */}
    <circle cx="116" cy="38" r="1.5" fill="#f87171" opacity="0.9" />
    <circle cx="120" cy="62" r="2" fill="#ef4444" opacity="0.8" />
    <circle cx="114" cy="82" r="1.5" fill="#f59e0b" opacity="0.9" />
    <circle cx="122" cy="95" r="1" fill="#f87171" opacity="0.7" />

    <defs>
      <filter id="glow-left" x="10" y="7" width="110" height="104" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#ef4444" floodOpacity="0.2" />
      </filter>
      <filter id="glow-right" x="115" y="14" width="58" height="104" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#ef4444" floodOpacity="0.2" />
      </filter>
    </defs>
  </svg>
);

// Ticket Icon for Stub Pill
const TicketIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v2z" />
    <path d="M13 5v14" strokeDasharray="2 2" />
  </svg>
);

export default function NotFound() {
  return (
    <div className="not-found-page">
      {/* Background Soft Red Glow */}
      <div className="not-found-glow-bg"></div>

      {/* Main Centered Content */}
      <div className="not-found-container">
        {/* Torn Ticket Graphic */}
        <div className="illustration-wrapper">
          <TornTicketIllustration />
        </div>

        {/* 404 Code & Headline */}
        <h1 className="not-found-code">404</h1>
        <h2 className="not-found-title">Page Not Found</h2>

        {/* Description Paragraph */}
        <p className="not-found-desc">
          Looks like this ticket stub leads nowhere — the page you're looking for has gone dark. Check the URL or head back to the main stage.
        </p>

        {/* Buttons Group */}
        <div className="not-found-actions">
          <Link to="/helpsupport" className="btn-visit-help">
            Visit Help Center
          </Link>
          <Link to="/" className="btn-go-home">
            Go Home
          </Link>
        </div>

        {/* Bottom Ticket Stub Pill Badge */}
        <div className="ticket-stub-pill">
          <TicketIcon />
          <span>TICKET #404 — SEAT: NOT FOUND</span>
        </div>
      </div>

      {/* Footer Legal Note */}
      <footer className="not-found-legal-footer">
        <p>
          <strong>Note:</strong> By using www.eventsfare.com (our website), you are fully accepting the Privacy Policy available at{" "}
          <a href="https://eventsfare.com/privacy" target="_blank" rel="noopener noreferrer">
            https://eventsfare.com/privacy
          </a>{" "}
          governing your access to Eventsfare. If you do not accept the{" "}
          <a href="https://eventsfare.com/privacy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          , you must immediately exit Eventsfare.
        </p>
      </footer>
    </div>
  );
}