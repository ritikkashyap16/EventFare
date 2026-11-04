import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";

const ServerErrorIllustration = () => (
  <svg width="180" height="120" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4">
    {/* Cloud Shape */}
    <path
      d="M132 58C132 43.6406 120.359 32 106 32C102.3 32 98.78 32.77 95.6 34.16C90.77 26.6 82.35 21.5 72.5 21.5C56.2076 21.5 43 34.7076 43 51C43 52.4 43.1 53.78 43.29 55.12C38.77 57.3 35.7 61.94 35.7 67.2C35.7 75.0426 42.0574 81.4 49.9 81.4H132C143.542 81.4 152.9 72.042 152.9 60.5C152.9 49.53 144.45 40.54 133.68 39.66"
      fill="#e4e4e7"
    />

    {/* Server Box (3 Rows with dots) */}
    <g transform="translate(82, 38)">
      <rect x="0" y="0" width="48" height="34" rx="5" fill="#18181c" stroke="#27272a" strokeWidth="2" />
      {/* Row 1 */}
      <line x1="0" y1="11" x2="48" y2="11" stroke="#27272a" strokeWidth="1" />
      <circle cx="10" cy="5.5" r="1.75" fill="#a1a1aa" />
      <circle cx="17" cy="5.5" r="1.75" fill="#a1a1aa" />
      <circle cx="24" cy="5.5" r="1.75" fill="#a1a1aa" />
      {/* Row 2 */}
      <line x1="0" y1="22" x2="48" y2="22" stroke="#27272a" strokeWidth="1" />
      <circle cx="10" cy="16.5" r="1.75" fill="#a1a1aa" />
      <circle cx="17" cy="16.5" r="1.75" fill="#a1a1aa" />
      <circle cx="24" cy="16.5" r="1.75" fill="#a1a1aa" />
      {/* Row 3 */}
      <circle cx="10" cy="27.5" r="1.75" fill="#a1a1aa" />
      <circle cx="17" cy="27.5" r="1.75" fill="#a1a1aa" />
      <circle cx="24" cy="27.5" r="1.75" fill="#a1a1aa" />
    </g>

    {/* Warning Sign */}
    <g transform="translate(48, 44)">
      <path
        d="M20 2L38 34H2L20 2Z"
        fill="#dc2626"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="18.5" y="11" width="3" height="10" rx="1.5" fill="#ffffff" />
      <circle cx="20" cy="26" r="1.75" fill="#ffffff" />
    </g>
  </svg>
);

export default function ServerError() {
  const navigate = useNavigate();

  const handleReportIssue = () => {
    navigate("/helpsupport");
  };

  const handleTryAgain = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between items-center relative overflow-hidden">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Centered Content */}
      <div className="flex flex-col items-center text-center px-4 max-w-md my-auto pt-32 pb-12 z-10">
        {/* Graphic */}
        <ServerErrorIllustration />

        {/* 500 Code */}
        <h1 className="text-6xl md:text-7xl font-black text-red-600 mb-2 tracking-tight">
          500
        </h1>

        {/* Title */}
        <h2 className="text-xl font-bold text-white mb-3">
          Server Error
        </h2>

        {/* Description */}
        <p className="text-xs md:text-sm text-zinc-400 leading-relaxed mb-7">
          Our engineers are working on to restore the show.<br className="hidden sm:inline" />
          Please try again in a few moments.
        </p>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleReportIssue}
            className="bg-[#c02626] hover:bg-[#a01f1f] text-white font-medium text-xs md:text-sm py-2.5 px-6 rounded-md transition duration-200 shadow-md cursor-pointer min-w-[130px]"
          >
            Report Issue
          </button>

          <button
            type="button"
            onClick={handleTryAgain}
            className="bg-transparent border border-zinc-700 hover:bg-zinc-800 text-white font-medium text-xs md:text-sm py-2.5 px-6 rounded-md transition duration-200 cursor-pointer min-w-[130px]"
          >
            Try Again
          </button>
        </div>
      </div>

      {/* Footer Legal Note */}
      <footer className="w-full max-w-4xl text-center px-6 py-6 text-[10px] text-zinc-500 leading-relaxed z-10">
        <p>
          Note: By using www.eventsfare.com (our website), you are fully accepting the Privacy Policy available at{" "}
          <a href="https://eventsfare.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-400">
            https://eventsfare.com/privacy
          </a>{" "}
          governing your access to Eventsfare. If you do not accept the{" "}
          <a href="https://eventsfare.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-400">
            Privacy Policy
          </a>
          , you must immediately exit Eventsfare.
        </p>
      </footer>
    </div>
  );
}
