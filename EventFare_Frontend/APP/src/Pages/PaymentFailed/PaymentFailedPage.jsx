import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { getAuthSession } from "../../utils/authStorage.js";
import {
  ArrowLeft,
  ChevronRight,
  UserRound,
  X,
  Copy,
  Check,
  RotateCcw,
  CreditCard,
  RadioTower,
  Building2,
  Clock3,
} from "lucide-react";

// ========================================================
// BROKEN CREDIT CARD SVG ILLUSTRATION
// Matches the exact visual from the reference mockup
// ========================================================
const BrokenCardIllustration = () => (
  <div className="relative w-[260px] sm:w-[290px] h-[130px] sm:h-[145px] mx-auto select-none">
    <svg
      viewBox="0 0 290 145"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)]"
    >
      <defs>
        {/* Soft shadow under card */}
        <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        {/* Electric crack glow */}
        <filter id="crackGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Shadow */}
      <ellipse
        cx="145"
        cy="125"
        rx="95"
        ry="10"
        fill="#000000"
        opacity="0.8"
        filter="url(#cardShadow)"
      />

      {/* Confetti particles */}
      <rect x="36" y="16" width="6" height="4" rx="1.5" fill="#c83830" transform="rotate(-18 36 16)" />
      <circle cx="250" cy="22" r="3" fill="#d63b32" />
      <rect x="210" y="38" width="5" height="7" rx="1" fill="#c8a328" transform="rotate(8 210 38)" />
      <circle cx="48" cy="115" r="3.5" fill="#c29d25" />
      <rect x="256" y="108" width="7" height="4.5" rx="1" fill="#cf382e" transform="rotate(12 256 108)" />
      <circle cx="95" cy="12" r="2" fill="#d63b32" opacity="0.7" />
      <circle cx="185" cy="14" r="2.5" fill="#c8a328" opacity="0.7" />

      {/* Left Card Half (Tilted Counter-Clockwise) */}
      <g transform="translate(32, 22) rotate(-8)">
        {/* Card Body */}
        <rect
          x="0"
          y="0"
          width="116"
          height="76"
          rx="9"
          fill="#171823"
          stroke="#555869"
          strokeWidth="1.2"
        />
        {/* Magnetic stripe block */}
        <rect x="0" y="16" width="116" height="15" fill="#20212f" />
        {/* Gold EMV Chip */}
        <rect x="14" y="38" width="19" height="15" rx="2.5" fill="#b08e33" />
        <rect x="16" y="40" width="15" height="11" rx="1.5" fill="none" stroke="#756129" strokeWidth="0.8" />
        <line x1="23.5" y1="38" x2="23.5" y2="53" stroke="#756129" strokeWidth="0.8" />
        <line x1="14" y1="45.5" x2="29" y2="45.5" stroke="#756129" strokeWidth="0.8" />
        {/* Number dashes */}
        <rect x="40" y="43" width="28" height="3" rx="1.5" fill="#555767" />
        <rect x="40" y="49" width="36" height="2.5" rx="1.2" fill="#454756" />
        {/* Bottom cardholder placeholder */}
        <rect x="14" y="60" width="26" height="3.5" rx="1.5" fill="#3f404e" />
      </g>

      {/* Right Card Half (Tilted Clockwise) */}
      <g transform="translate(142, 22) rotate(8)">
        {/* Card Body */}
        <rect
          x="0"
          y="0"
          width="116"
          height="76"
          rx="9"
          fill="#1a1a28"
          stroke="#5b5d6e"
          strokeWidth="1.2"
        />
        {/* Magnetic stripe block */}
        <rect x="0" y="14" width="116" height="17" fill="#20212f" />
        {/* Security / Hologram box */}
        <rect x="80" y="38" width="22" height="16" rx="2.5" fill="#242431" stroke="#373748" strokeWidth="1" />
        {/* Right number dashes */}
        <rect x="22" y="42" width="34" height="3" rx="1.5" fill="#585967" />
        <rect x="18" y="48" width="40" height="2.5" rx="1.2" fill="#484a58" />
      </g>

      {/* Electric Red Crack between card halves */}
      <g filter="url(#crackGlow)">
        {/* Ambient red streak */}
        <path
          d="M144 14 L152 42 L143 65 L150 92 L144 114"
          stroke="#ff261b"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
        {/* Sharp core electric crack */}
        <path
          d="M144 14 L152 42 L143 65 L150 92 L144 114"
          stroke="#ff756f"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Jagged spark branches */}
        <line x1="152" y1="42" x2="160" y2="49" stroke="#ff382e" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="143" y1="65" x2="136" y2="72" stroke="#ff382e" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="150" y1="92" x2="157" y2="98" stroke="#ff382e" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  </div>
);

export default function PaymentFailed() {
  const navigate = useNavigate();
  const location = useLocation();

  // Booking details (supports dynamic data passed from payment page, with fallback matching reference screenshot)
  const bookingData = location.state || {};
  const eventTitle = bookingData.eventTitle || bookingData.movieTitle || bookingData.event || "Samay Raina Unfiltered";
  const bookingDate = bookingData.date || bookingData.showDate || "August 25, 2025";
  const amountFormatted = bookingData.amount ? `₹${Number(bookingData.amount).toLocaleString()}` : "₹4,097";
  const bookingId = bookingData.bookingId || "TC2024-AB123456";

  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(bookingId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRetry = () => {
    if (bookingData.returnPath) {
      navigate(bookingData.returnPath);
    } else {
      navigate(-1);
    }
  };

  const handleChooseAnother = () => {
    if (bookingData.returnPath) {
      navigate(bookingData.returnPath);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#07060a] text-white flex flex-col font-sans relative overflow-x-hidden selection:bg-red-950 selection:text-white">
      {/* Background ambient radial glow */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_65%_45%_at_50%_35%,rgba(146,26,22,0.14),transparent_70%)] z-0" />

      {/* ========================================================
          TOP HEADER BAR
      ======================================================== */}
      <header className="relative z-20 w-full h-16 border-b border-[#16161f]/80 flex items-center justify-between px-5 sm:px-10 lg:px-14">
        {/* Left: Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition text-sm font-medium cursor-pointer"
        >
          <ArrowLeft size={17} strokeWidth={2} />
          <span>Back</span>
        </button>

        {/* Center: Breadcrumbs */}
        <div className="hidden sm:flex items-center gap-2 text-xs font-medium">
          <span className="text-zinc-500">Ticket</span>
          <ChevronRight size={13} className="text-zinc-600" />
          <span className="text-zinc-500">Checkout</span>
          <ChevronRight size={13} className="text-zinc-600" />
          <span className="text-zinc-300 font-semibold">Payment</span>
        </div>

        {/* Right: Help & Profile */}
        <div className="flex items-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={() => { if (getAuthSession()) { navigate("/profile", { state: { activePage: "HelpAndSupport" } }); } else { navigate("/helpsupport"); } }}
            className="text-zinc-400 hover:text-white transition text-sm font-medium cursor-pointer"
          >
            Help
          </button>

          <Link
            to="/profile"
            aria-label="Profile"
            className="w-8 h-8 rounded-full border border-[#3e1719] bg-[#1a0e13] flex items-center justify-center text-[#c53229] hover:border-[#6e2225] transition"
          >
            <UserRound size={15} strokeWidth={2} />
          </Link>
        </div>
      </header>

      {/* ========================================================
          MAIN CONTENT AREA
      ======================================================== */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12">
        {/* Broken Card Illustration */}
        <div className="mb-2 sm:mb-3">
          <BrokenCardIllustration />
        </div>

        {/* Main Card Modal Box */}
        <div className="w-full max-w-[480px] bg-[#101017] border border-[#3c1719] rounded-2xl sm:rounded-3xl p-6 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative overflow-hidden">
          {/* Subtle Red Top Accent Glow Line */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#b52924] to-transparent" />

          {/* Red X Icon Badge */}
          <div className="flex justify-center">
            <div className="relative w-16 h-16 flex items-center justify-center">
              {/* Layered concentric glowing rings */}
              <div className="absolute inset-0 rounded-full border border-[#6b1e1b]/60 opacity-80" />
              <div className="absolute inset-1.5 rounded-full border border-[#83231f]/70 opacity-90" />
              <div className="w-11 h-11 rounded-full bg-[#b92f28] shadow-[0_0_24px_rgba(196,45,38,0.55)] flex items-center justify-center text-white">
                <X size={22} strokeWidth={2.8} />
              </div>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-center text-xl sm:text-2xl font-bold text-[#f2eff2] tracking-tight mt-4">
            Payment Failed
          </h1>

          {/* Description */}
          <p className="text-center text-xs sm:text-[13px] text-zinc-400 leading-relaxed mt-2">
            Looks like your payment didn't go through.
            <br />
            Your account has not been charged.
          </p>

          {/* Possible Reasons */}
          <div className="mt-6 w-full">
            <h2 className="text-[11px] font-bold tracking-wider text-zinc-500 uppercase mb-2.5">
              POSSIBLE REASONS
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {/* Incorrect card details */}
              <div className="h-11 rounded-xl border border-[#381a1d] bg-[#161117] px-3.5 flex items-center gap-2.5">
                <CreditCard size={15} strokeWidth={1.7} className="text-[#cac6a3] shrink-0" />
                <span className="text-xs text-zinc-400 truncate">Incorrect card details</span>
              </div>

              {/* Network issue */}
              <div className="h-11 rounded-xl border border-[#381a1d] bg-[#161117] px-3.5 flex items-center gap-2.5">
                <RadioTower size={15} strokeWidth={1.7} className="text-[#cac7af] shrink-0" />
                <span className="text-xs text-zinc-400 truncate">Network issue</span>
              </div>

              {/* Bank declined */}
              <div className="h-11 rounded-xl border border-[#381a1d] bg-[#161117] px-3.5 flex items-center gap-2.5">
                <Building2 size={15} strokeWidth={1.7} className="text-[#cac6a3] shrink-0" />
                <span className="text-xs text-zinc-400 truncate">Bank declined</span>
              </div>

              {/* Session expired */}
              <div className="h-11 rounded-xl border border-[#381a1d] bg-[#161117] px-3.5 flex items-center gap-2.5">
                <Clock3 size={15} strokeWidth={1.7} className="text-[#cac6a3] shrink-0" />
                <span className="text-xs text-zinc-400 truncate">Session expired</span>
              </div>
            </div>
          </div>

          {/* Details Box */}
          <div className="mt-6 w-full rounded-2xl border border-[#26262e] bg-[#131319] px-4 py-1 divide-y divide-[#22222a]">
            {/* Event */}
            <div className="py-3 flex items-center justify-between text-xs sm:text-[13px]">
              <span className="text-zinc-400">Event</span>
              <span className="font-bold text-[#eeeef0]">{eventTitle}</span>
            </div>

            {/* Date */}
            <div className="py-3 flex items-center justify-between text-xs sm:text-[13px]">
              <span className="text-zinc-400">Date</span>
              <span className="font-bold text-[#eeeef0]">{bookingDate}</span>
            </div>

            {/* Amount */}
            <div className="py-3 flex items-center justify-between text-xs sm:text-[13px]">
              <span className="text-zinc-400">Amount</span>
              <span className="font-bold text-[#dcae25]">{amountFormatted}</span>
            </div>

            {/* Booking ID with Copy */}
            <div className="py-3 flex items-center justify-between text-xs sm:text-[13px]">
              <span className="text-zinc-400">Booking ID</span>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#dcae25] tracking-wide">{bookingId}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  title="Copy Booking ID"
                  aria-label="Copy Booking ID"
                  className="p-1 rounded text-[#dcae25] hover:text-yellow-300 transition cursor-pointer relative"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  {copied && (
                    <span className="absolute -top-7 right-0 bg-zinc-800 text-white text-[10px] px-1.5 py-0.5 rounded shadow">
                      Copied!
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col gap-2.5">
            {/* Retry Payment */}
            <button
              type="button"
              onClick={handleRetry}
              className="w-full h-12 rounded-xl bg-[#c7332a] hover:bg-[#db3a30] transition shadow-[0_4px_22px_rgba(199,51,42,0.35)] flex items-center justify-center gap-2 font-bold text-sm text-white cursor-pointer active:scale-[0.99]"
            >
              <RotateCcw size={16} strokeWidth={2.4} />
              <span>Retry Payment</span>
            </button>

            {/* Choose Another Payment Method */}
            <button
              type="button"
              onClick={handleChooseAnother}
              className="w-full h-12 rounded-xl border border-[#2a2a32] bg-[#17171d] hover:bg-[#1f1f27] hover:border-[#403842] transition flex items-center justify-center font-bold text-xs sm:text-sm text-zinc-400 hover:text-white cursor-pointer"
            >
              <span>Choose Another Payment Method</span>
            </button>
          </div>
        </div>

        {/* Footer Support and Note */}
        <div className="mt-8 text-center flex flex-col items-center gap-3 max-w-xl">
          <p className="text-xs text-zinc-500">
            Need help?{" "}
            <button
              type="button"
              onClick={() => { if (getAuthSession()) { navigate("/profile", { state: { activePage: "HelpAndSupport" } }); } else { navigate("/helpsupport"); } }}
              className="text-[#c8322a] hover:underline font-medium cursor-pointer"
            >
              Contact our support team
            </button>
          </p>

          <p className="text-[11px] leading-relaxed text-zinc-600">
            <span className="font-semibold text-zinc-500">Note:</span> By using www.eventsfare.com, you fully accept the{" "}
            <Link to="/terms" className="text-[#a82c27] hover:underline">
              Privacy Policy
            </Link>
            . By clicking Proceed, you agree to the terms and conditions.
          </p>
        </div>
      </main>
    </div>
  );
}
