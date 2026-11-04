import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { clearAuthSession } from "../../utils/authStorage.js";
import "./LogoutModal.css";

// Yellow Door + Arrow Logout Icon (Matching exact reference mockup)
const LogoutDoorIcon = () => (
  <svg
    width="44"
    height="44"
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Left vertical door bracket */}
    <path
      d="M17 10H10C8.89543 10 8 10.8954 8 12V32C8 33.1046 8.89543 34 10 34H17"
      stroke="#facc15"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Arrow pointing right */}
    <path
      d="M24 15L31 22L24 29"
      stroke="#facc15"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 22H31"
      stroke="#facc15"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function LogoutModal({ isOpen, onClose, onConfirm }) {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Reset logging out state when modal opens or closes
  useEffect(() => {
    if (isOpen) {
      setIsLoggingOut(false);
    }
  }, [isOpen]);

  // Handle ESC key press only if not actively logging out
  useEffect(() => {
    if (!isOpen || isLoggingOut) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isLoggingOut, onClose]);

  if (!isOpen) return null;

  const handleStartLogout = () => {
    setIsLoggingOut(true);

    // Display "Logging you out" screen briefly, then clear session and navigate to signed-out home page
    setTimeout(() => {
      clearAuthSession();
      if (onConfirm) onConfirm();
      navigate("/home");
    }, 1800);
  };

  return (
    <div
      className="logout-modal-backdrop"
      onClick={() => {
        if (!isLoggingOut) onClose();
      }}
    >
      <div
        className={`logout-modal-card ${isLoggingOut ? "is-logging-out" : ""}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-title"
      >
        {isLoggingOut ? (
          /* ========================================================
             LOGGING OUT TRANSITION STATE (MATCHING SCREENSHOT)
          ======================================================== */
          <div className="logout-modal-loading-content">
            <div className="logout-modal-spinner" aria-label="Logging you out" />
            <h2 id="logout-title" className="logout-modal-title">
              Logging you out
            </h2>
            <p className="logout-modal-subtitle" style={{ marginBottom: 0 }}>
              This will only take a moment.
            </p>
          </div>
        ) : (
          /* ========================================================
             CONFIRMATION DIALOG STATE
          ======================================================== */
          <>
            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="logout-modal-close-btn"
              aria-label="Close modal"
            >
              <X size={20} strokeWidth={2} />
            </button>

            {/* Centered Yellow Logout Door Icon */}
            <div className="logout-modal-icon-wrap">
              <LogoutDoorIcon />
            </div>

            {/* Heading & Subtitle */}
            <h2 id="logout-title" className="logout-modal-title">
              Log out of EventsFare?
            </h2>
            <p className="logout-modal-subtitle">
              You'll need to sign in again to view your tickets, EF Wallet and account settings.
            </p>

            {/* Dual Actions: Cancel & Log Out */}
            <div className="logout-modal-actions">
              <button
                type="button"
                onClick={onClose}
                className="logout-modal-cancel-btn"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleStartLogout}
                className="logout-modal-confirm-btn"
              >
                Log Out
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
