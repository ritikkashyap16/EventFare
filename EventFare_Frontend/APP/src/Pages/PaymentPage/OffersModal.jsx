import React, { useState } from "react";
import { Copy, Check, Info, X } from "lucide-react";
import "./OffersModal.css";

// SVG Icon for the Yellow Price Tag in the Header
const TagHeaderIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#facc15"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8 8a2 2 0 0 0 2.828 0l7.172-7.172a2 2 0 0 0 0-2.828l-8-8z" />
    <circle cx="7.5" cy="7.5" r="1.5" fill="#facc15" stroke="none" />
  </svg>
);

// SVG Icon for Phone + Card outline (UPI Recommended Card)
const UpiPhoneIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#facc15"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="8" height="16" rx="2" />
    <rect x="13" y="8" width="8" height="12" rx="1.5" />
    <line x1="5" y1="8" x2="9" y2="8" />
    <line x1="15" y1="12" x2="19" y2="12" />
  </svg>
);

// Crisp Vector SVG for HDFC Bank Logo
const HdfcLogo = () => (
  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
    <rect width="36" height="36" rx="6" fill="#ffffff" />
    {/* Blue outer brackets */}
    <path d="M6 6H13V9H9V13H6V6Z" fill="#004c8f" />
    <path d="M30 6H23V9H27V13H30V6Z" fill="#004c8f" />
    <path d="M6 30H13V27H9V23H6V30Z" fill="#004c8f" />
    <path d="M30 30H23V27H27V23H30V30Z" fill="#004c8f" />
    {/* Central Red Square Cross */}
    <rect x="14" y="9" width="8" height="18" fill="#ed1c24" />
    <rect x="9" y="14" width="18" height="8" fill="#ed1c24" />
  </svg>
);

// Crisp Vector SVG for Axis Bank Logo
const AxisLogo = () => (
  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
    <rect width="36" height="36" rx="6" fill="#97144d" />
    <path d="M18 8L27 26H21.5L18 19L14.5 26H9L18 8Z" fill="#ffffff" />
  </svg>
);

// Crisp Vector SVG for Paytm / Wallet Logo
const WalletLogo = () => (
  <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
    <rect width="36" height="36" rx="6" fill="#002e6e" />
    <path
      d="M10 12H24C25.1 12 26 12.9 26 14V22C26 23.1 25.1 24 24 24H10C8.9 24 8 23.1 8 22V14C8 12.9 8.9 12 10 12Z"
      stroke="#00b9f1"
      strokeWidth="2"
    />
    <circle cx="21" cy="18" r="2" fill="#00b9f1" />
  </svg>
);

const OFFERS_DATA = [
  {
    id: "upi-150",
    code: "UPI150",
    amount: 150,
    type: "fixed",
    category: "UPI",
    isRecommended: true,
    iconType: "upi",
    title: "Flat ₹150 off on UPI payments",
    description: "Pay with any UPI app. Applicable on orders above ₹2,000.",
    expiry: "Valid till 31 Oct · T&C apply",
    saveAmount: "Save ₹150",
  },
  {
    id: "hdfc-10",
    code: "HDFC10",
    amount: 300,
    type: "fixed",
    category: "Credit Card",
    isRecommended: false,
    iconType: "hdfc",
    title: "10% instant discount on HDFC Credit Cards",
    description: "Up to ₹300 on a single transaction. Not valid on EMI.",
    expiry: "Valid till 15 Nov · T&C apply",
    saveAmount: "Save ₹300",
  },
  {
    id: "hdfc-10-debit",
    code: "HDFC10",
    amount: 300,
    type: "fixed",
    category: "Debit Card",
    isRecommended: false,
    iconType: "hdfc",
    title: "10% instant discount on HDFC Credit Cards",
    description: "Up to ₹300 on a single transaction. Not valid on EMI.",
    expiry: "Valid till 15 Nov · T&C apply",
    saveAmount: "Save ₹300",
  },
  {
    id: "axis-200",
    code: "AXIS200",
    amount: 200,
    type: "fixed",
    category: "Credit Card",
    isRecommended: false,
    iconType: "axis",
    title: "₹200 instant discount on Axis Bank Cards",
    description: "Applicable on movie and event tickets above ₹1,500.",
    expiry: "Valid till 30 Nov · T&C apply",
    saveAmount: "Save ₹200",
  },
  {
    id: "paytm-100",
    code: "PAYTM100",
    amount: 100,
    type: "fixed",
    category: "Wallets",
    isRecommended: false,
    iconType: "wallet",
    title: "Flat ₹100 Cashback on Paytm Wallet",
    description: "Pay using Paytm Wallet on minimum order of ₹1,000.",
    expiry: "Valid till 10 Nov · T&C apply",
    saveAmount: "Save ₹100",
  },
  {
    id: "first-10",
    code: "FIRST10",
    amount: 835,
    type: "fixed",
    category: "Other",
    isRecommended: false,
    iconType: "hdfc",
    title: "10% instant discount on HDFC Credit Cards",
    description: "Up to ₹300 on a single transaction. Not valid on EMI.",
    expiry: "Valid till 15 Nov · T&C apply",
    saveAmount: "Save ₹300",
  },
];

const CATEGORIES = [
  "All offers",
  "UPI",
  "Credit Card",
  "Debit Card",
  "Wallets",
  "Other",
];

export default function OffersModal({
  isOpen,
  onClose,
  currentlyAppliedCode,
  onSelectOffer,
  orderTotal = 7524,
}) {
  const [activeCategory, setActiveCategory] = useState("All offers");
  const [couponInput, setCouponInput] = useState("");
  const [copiedCode, setCopiedCode] = useState("");
  const [inputError, setInputError] = useState("");

  if (!isOpen) return null;

  const handleCopyCode = (code, e) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setCouponInput(code);
    setInputError("");
    setTimeout(() => {
      setCopiedCode("");
    }, 2000);
  };

  const handleApplyInput = (e) => {
    e.preventDefault();
    const clean = couponInput.trim().toUpperCase();
    if (!clean) return;

    const matched = OFFERS_DATA.find((o) => o.code === clean);
    if (matched) {
      onSelectOffer({
        code: matched.code,
        amount: matched.amount,
        type: matched.type,
      });
      onClose();
    } else {
      setInputError("Invalid coupon code. Please choose from available offers below.");
    }
  };

  const handleOfferClick = (offer) => {
    onSelectOffer({
      code: offer.code,
      amount: offer.amount,
      type: offer.type,
    });
    onClose();
  };

  // Filter offers by selected category
  const filteredOffers =
    activeCategory === "All offers"
      ? OFFERS_DATA
      : OFFERS_DATA.filter((o) => o.category === activeCategory);

  const formattedTotal = Number(orderTotal || 7524).toLocaleString("en-IN");

  return (
    <div className="om-backdrop" onClick={onClose}>
      <div className="om-modal" onClick={(e) => e.stopPropagation()}>
        {/* ==========================================
            HEADER
        ========================================== */}
        <div className="om-header">
          <div className="om-header-left">
            <TagHeaderIcon />
            <div>
              <h2 className="om-title">Offers & Coupons</h2>
              <p className="om-subtitle">
                Pick an offer or apply a coupon to save on this booking
              </p>
            </div>
          </div>
          <button
            type="button"
            className="om-close-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        {/* ==========================================
            COUPON INPUT ROW
        ========================================== */}
        <form onSubmit={handleApplyInput} className="om-input-form">
          <div className="om-input-wrapper">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={couponInput}
              onChange={(e) => {
                setCouponInput(e.target.value.toUpperCase());
                setInputError("");
              }}
              className="om-input-control"
            />
            <button
              type="submit"
              disabled={!couponInput.trim()}
              className={`om-input-apply-btn ${couponInput.trim() ? "active" : ""}`}
            >
              Apply
            </button>
          </div>
          {inputError && <div className="om-input-error">{inputError}</div>}
        </form>

        {/* ==========================================
            CATEGORY FILTER PILLS
        ========================================== */}
        <div className="om-categories-row">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`om-category-pill ${isSelected ? "selected" : ""}`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* ==========================================
            "AVAILABLE OFFERS" SECTION LABEL
        ========================================== */}
        <div className="om-section-label">AVAILABLE OFFERS</div>

        {/* ==========================================
            OFFERS SCROLLABLE LIST
        ========================================== */}
        <div className="om-offers-scroll">
          {filteredOffers.map((offer) => {
            const isApplied = currentlyAppliedCode === offer.code;

            return (
              <div
                key={offer.id}
                className={`om-offer-card ${offer.isRecommended ? "recommended-card" : ""}`}
                onClick={() => handleOfferClick(offer)}
              >
                {/* Left Brand / Feature Icon */}
                <div className="om-offer-icon-box">
                  {offer.iconType === "upi" ? (
                    <UpiPhoneIcon />
                  ) : offer.iconType === "axis" ? (
                    <AxisLogo />
                  ) : offer.iconType === "wallet" ? (
                    <WalletLogo />
                  ) : (
                    <HdfcLogo />
                  )}
                </div>

                {/* Offer Details */}
                <div className="om-offer-main">
                  <div className="om-offer-title-row">
                    <span className="om-offer-title">{offer.title}</span>
                    {offer.isRecommended && (
                      <span className="om-recommended-badge">Recommended</span>
                    )}
                  </div>

                  <p className="om-offer-desc">{offer.description}</p>

                  {/* Code Pill + Expiry Note */}
                  <div className="om-offer-footer-row">
                    <div
                      className="om-code-pill"
                      onClick={(e) => handleCopyCode(offer.code, e)}
                      title="Click to copy code"
                    >
                      <span className="om-code-text">{offer.code}</span>
                      {copiedCode === offer.code ? (
                        <Check size={12} className="text-emerald-400" />
                      ) : (
                        <Copy size={12} className="om-copy-icon" />
                      )}
                    </div>
                    <span className="om-expiry-text">{offer.expiry}</span>
                  </div>
                </div>

                {/* Right Action: Save amount + Apply button */}
                <div className="om-offer-action">
                  <span className="om-save-text">{offer.saveAmount}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOfferClick(offer);
                    }}
                    className={`om-apply-btn ${
                      isApplied
                        ? "applied"
                        : offer.isRecommended
                        ? "recommended-apply"
                        : ""
                    }`}
                  >
                    {isApplied ? "Applied ✓" : "Apply"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ==========================================
            MODAL FOOTER NOTE
        ========================================== */}
        <div className="om-footer-note">
          <Info size={14} className="om-info-icon" />
          <span>
            Offers can't be combined. Applicable on your order total of ₹{formattedTotal}.
          </span>
        </div>
      </div>
    </div>
  );
}
