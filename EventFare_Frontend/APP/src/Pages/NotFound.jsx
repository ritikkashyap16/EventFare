import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";

const TornTicketGraphic = () => (
  <div className="relative flex items-center justify-center gap-3 mb-5">
    <div className="transform -rotate-12 bg-black border-2 border-red-600 rounded-xl px-5 py-3 shadow-[0_0_25px_rgba(220,38,38,0.4)]">
      <span className="text-red-600 text-3xl font-black tracking-widest">TIC</span>
    </div>
    <div className="transform rotate-12 bg-black border-2 border-red-600 rounded-xl px-5 py-3 shadow-[0_0_25px_rgba(220,38,38,0.4)]">
      <span className="text-red-600 text-3xl font-black tracking-widest">KET</span>
    </div>
  </div>
);

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between items-center relative overflow-hidden">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Centered Content */}
      <div className="flex flex-col items-center text-center px-4 max-w-md my-auto pt-32 pb-12 z-10">
        {/* Ticket Graphic */}
        <TornTicketGraphic />

        {/* 404 Heading */}
        <h1 className="text-6xl md:text-7xl font-black text-red-600 mb-2 tracking-tight">
          404
        </h1>

        {/* Title */}
        <h2 className="text-xl font-bold text-white mb-3">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-xs md:text-sm text-zinc-400 leading-relaxed mb-6">
          The page you are looking for does not exist. Check URL<br className="hidden sm:inline" />
          or head back to home page.
        </p>

        {/* Visit Help Center Button */}
        <button
          type="button"
          onClick={() => navigate("/home")}
          className="bg-[#c02626] hover:bg-[#a01f1f] text-white font-medium text-xs md:text-sm py-2.5 px-6 rounded-md transition duration-200 shadow-md cursor-pointer"
        >
          Visit Help Center
        </button>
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