import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./PaymentPage.css";

import Navbar from "../../components/Navbar/Navbar.jsx";
import ProgressSteps from "../../components/ProgressBar/ProgressBar.jsx";
import PaymentMethods from "../../components/PaymentMethods/PaymentMethods.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import { getPaymentPageData } from "./PaymentPage_data.js";
import { recordBookingTransition } from "../FoodDrinksPage/BookingData.js";

function PaymentLoaderModal({ activePaymentLabel, onComplete }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 2200);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="PaymentPage_custom-modal-overlay">
      <div className="PaymentPage_processing-card">
        <div className="PaymentPage_modal-spinner" />
        <h3>Redirecting to Gateway...</h3>
        <p>Processing via {activePaymentLabel}</p>
      </div>
    </div>
  );
}

function AvailableOffersModal({ onClose, currentlyAppliedCode, onSelectOffer }) {
  const offers = [
    { code: "EVENT500", amount: 500, type: "fixed" },
    { code: "WELCOME10", amount: 10, type: "percentage" },
    { code: "FAREC50", amount: 250, type: "fixed" },
  ];

  return (
    <div className="PaymentPage_custom-modal-overlay" onClick={onClose}>
      <div className="PaymentPage_offers-modal" onClick={(event) => event.stopPropagation()}>
        <div className="PaymentPage_offers-modal-header">
          <h3>Available Offers</h3>
          <button type="button" onClick={onClose}>×</button>
        </div>
        {offers.map((offer) => (
          <button
            type="button"
            className={`PaymentPage_offer-row${currentlyAppliedCode === offer.code ? " PaymentPage_offer-selected" : ""}`}
            key={offer.code}
            onClick={() => {
              onSelectOffer({ ...offer });
              onClose();
            }}
          >
            <span><strong>{offer.code}</strong><small>{offer.type === "percentage" ? `${offer.amount}% off` : `₹${offer.amount} off`}</small></span>
            <span>{currentlyAppliedCode === offer.code ? "Applied" : "Apply"}</span>
          </button>
        ))}
      </div>
    </div>
  );
}



function PaymentPage() {
  const navigate = useNavigate();
  const { movieSlug, eventSlug, seatSlug } = useParams();
  const pageData = useMemo(() => getPaymentPageData(movieSlug, eventSlug, seatSlug), [movieSlug, eventSlug, seatSlug]);
  const { booking, foodItems } = pageData;

  const [redeemedCoins, setRedeemedCoins] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState("emi"); // Open EMI by default matching reference image
  const [selectedEmiPlan, setSelectedEmiPlan] = useState({
    id: "sbi-3m",
    amount: "₹2,508",
    tenure: "3mo",
    tag: "Free",
    isNoCost: true,
    bankName: "SBI Bank"
  });

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [showOffersModal, setShowOffersModal] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [activePaymentLabel, setActivePaymentLabel] = useState("");

  // Base constants matching screenshot exactly:
  const ticketCounts = booking.ticketCounts || {};
  const ticketPrices = booking.ticketPrices || { adult: 0, senior: 0, child: 0 };
  const baseTicketAdult = ticketCounts.adult * ticketPrices.adult;
  const baseTicketSenior = ticketCounts.senior * ticketPrices.senior;
  const baseTicketChild = ticketCounts.child * ticketPrices.child;
  const subtotalTickets = baseTicketAdult + baseTicketSenior + baseTicketChild; // 5637

  const foodDrinks = foodItems.reduce((total, item) => {
    const price = Number.parseFloat(String(item.price).replace(/[^0-9.]/g, "")) || 0;
    return total + price * (item.count || item.quantity || 0);
  }, 0);
  const convenienceFee = booking.convenienceFee ?? (foodItems.length > 0 ? 20 : 0);
  const taxes = booking.taxes ?? Math.round((subtotalTickets + foodDrinks) * 0.1);
  const subtotalExtras = foodDrinks + convenienceFee + taxes; // 1887

  const baseTotal = subtotalTickets + subtotalExtras; // 7524

  const coinDiscount = redeemedCoins ? 199 : 0;

  let couponDiscount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === "fixed") {
      couponDiscount = appliedCoupon.amount;
    } else if (appliedCoupon.type === "percentage") {
      couponDiscount = Math.round((baseTotal * appliedCoupon.amount) / 100);
    }
  }

  const finalTotal = Math.max(0, baseTotal - coinDiscount - couponDiscount);

  const handleToggleRedeem = () => {
    setRedeemedCoins((prev) => !prev);
  };

  const handleApplyCoupon = (overrideData) => {
    if (overrideData && overrideData.code) {
      setAppliedCoupon(overrideData);
      setCouponInput(overrideData.code);
      setCouponError("");
      return;
    }

    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    const couponsMap = {
      FIRST10: { code: "FIRST10", amount: 835, type: "fixed" },
      MOVIE20: { code: "MOVIE20", amount: 1505, type: "fixed" },
      WEEKEND15: { code: "WEEKEND15", amount: 1129, type: "fixed" },
      FOOD418: { code: "FOOD418", amount: 418, type: "fixed" },
      PREMIUM25: { code: "PREMIUM25", amount: 1881, type: "fixed" },
      EVENT500: { code: "EVENT500", amount: 500, type: "fixed" },
      WELCOME10: { code: "WELCOME10", amount: 10, type: "percentage" },
      FAREC50: { code: "FAREC50", amount: 250, type: "fixed" }
    };

    if (couponsMap[code]) {
      setAppliedCoupon(couponsMap[code]);
      setCouponError("");
    } else {
      setCouponError("Invalid code. Click 'Check Offers' to view valid codes");
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError("");
  };

  const handleInitiatePayment = (label) => {
    const gatewayLabel = label || (selectedEmiPlan ? `EMI (${selectedEmiPlan.bankName})` : "Payment Gateway");
    setActivePaymentLabel(gatewayLabel);
    setIsProcessing(true);
  };

  const handleLoaderComplete = () => {
    setIsProcessing(false);
    setPaymentSuccess(true);
  };

  const handleViewTicket = () => {
    const contentSlug = movieSlug ?? eventSlug;
    const contentPath = eventSlug ? `/event/${contentSlug}` : `/movie/${contentSlug}`;
    recordBookingTransition("payment", { ...booking, foodItems, ticketSubtotal: subtotalTickets, foodSubtotal: foodDrinks, convenienceFee, taxes, total: finalTotal, paymentMethod: activePaymentLabel });
    navigate(`${contentPath}/seat/${seatSlug}/food-and-drinks/payment/ticket`);
  };

  return (
    <div className="PaymentPage_payment-page">
      <div className="PaymentPage_page-background"></div>

      <Navbar />

      <ProgressSteps currentPage="Payment" className="PaymentPage_progress-reference" />

      <div className="PaymentPage_payment-content">
        <div className="PaymentPage_payment-left">
          <h1>Choose Payment Method</h1>
          <p className="PaymentPage_subtitle">Select an option below to expand and pay securely</p>

          <PaymentMethods
            redeemedCoins={redeemedCoins}
            onToggleRedeem={handleToggleRedeem}
            selectedMethod={selectedMethod}
            setSelectedMethod={setSelectedMethod}
            selectedEmiPlan={selectedEmiPlan}
            setSelectedEmiPlan={setSelectedEmiPlan}
            onInitiatePayment={handleInitiatePayment}
          />
        </div>

        <div className="PaymentPage_order-summary">
          <h2>Order Summary</h2>

          <h4>TICKETS</h4>

          <div className="PaymentPage_summary-row">
            <span>Adult × {ticketCounts.adult || 0}</span>
            <span>₹{baseTicketAdult.toLocaleString()}</span>
          </div>

          <div className="PaymentPage_summary-row">
            <span>Senior × {ticketCounts.senior || 0}</span>
            <span>₹{baseTicketSenior.toLocaleString()}</span>
          </div>

          <div className="PaymentPage_summary-row">
            <span>Child × {ticketCounts.child || 0}</span>
            <span>₹{baseTicketChild.toLocaleString()}</span>
          </div>

          <p className="PaymentPage_seats">Seats {booking.selectedSeats?.join(", ") || "None"}</p>

          <div className="PaymentPage_divider"></div>

          <h4>EXTRAS</h4>

          <div className="PaymentPage_summary-row">
            <span>Food & Drinks</span>
            <span>₹{foodDrinks.toLocaleString()}</span>
          </div>

          <div className="PaymentPage_summary-row">
            <span>Convenience Fee</span>
            <span>₹{convenienceFee.toLocaleString()}</span>
          </div>

          <div className="PaymentPage_summary-row">
            <span>Taxes</span>
            <span>₹{taxes.toLocaleString()}</span>
          </div>

          {redeemedCoins && (
            <div className="PaymentPage_summary-row" style={{ color: "#4ce094" }}>
              <span>Fare Coins Discount</span>
              <span>-₹199</span>
            </div>
          )}

          {appliedCoupon && (
            <div className="PaymentPage_summary-row" style={{ color: "#4ce094" }}>
              <span>Coupon ({appliedCoupon.code})</span>
              <span>-₹{couponDiscount.toLocaleString()}</span>
            </div>
          )}

          {/* Coupon input */}
          {!appliedCoupon ? (
            <div className="PaymentPage_coupon">
              <span>◇</span>
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
              />
              <button onClick={handleApplyCoupon}>Apply</button>
            </div>
          ) : (
            <div className="PaymentPage_applied-coupon-row">
              <span>✓ Coupon {appliedCoupon.code} Applied</span>
              <button onClick={handleRemoveCoupon}>Remove</button>
            </div>
          )}

          {couponError && <p className="PaymentPage_coupon-err-msg">{couponError}</p>}

          <div
            className="PaymentPage_offers"
            onClick={() => setShowOffersModal(true)}
          >
            Check Offers →
          </div>

          <div className="PaymentPage_divider"></div>

          <div className="PaymentPage_total">
            <span>TOTAL</span>
            <strong>₹{finalTotal.toLocaleString()}</strong>
          </div>

          <button
            className="PaymentPage_pay-button"
            onClick={() => handleInitiatePayment()}
          >
            Pay ₹{finalTotal.toLocaleString()}
          </button>
        </div>
      </div>

      {isProcessing && (
        <PaymentLoaderModal
          activePaymentLabel={activePaymentLabel}
          onComplete={handleLoaderComplete}
        />
      )}

      {paymentSuccess && (
        <div className="PaymentPage_custom-modal-overlay">
          <div className="PaymentPage_success-receipt-card">
            <div className="PaymentPage_success-check-badge">✓</div>
            <h2>Booking Confirmed!</h2>
            <p>Tickets booked successfully for Events Fare.</p>

            <div className="PaymentPage_receipt-details-box">
              <div><span>Total Paid:</span> <strong>₹{finalTotal.toLocaleString()}</strong></div>
              <div><span>Payment Method:</span> <strong>{activePaymentLabel}</strong></div>
              <div><span>Booking ID:</span> <strong>EVF-982415</strong></div>
              <div><span>Seats:</span> <strong>{booking.selectedSeats?.join(", ") || "None"}</strong></div>
            </div>

            <button className="PaymentPage_done-btn" onClick={handleViewTicket}>
              Close & View Ticket
            </button>
          </div>
        </div>
      )}

      {showOffersModal && (
        <AvailableOffersModal
          onClose={() => setShowOffersModal(false)}
          currentlyAppliedCode={appliedCoupon?.code}
          onSelectOffer={(selectedOfferData) => {
            handleApplyCoupon(selectedOfferData);
          }}
        />
      )}

      <Footer />
    </div>
  );
}

export default PaymentPage;