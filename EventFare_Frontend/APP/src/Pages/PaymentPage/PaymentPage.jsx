import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./PaymentPage.css";

import Navbar from "../../components/Navbar/Navbar";
import ProgressSteps from "../../components/ProgressBar/ProgressBar";
import PaymentMethods from "../../components/PaymentMethods/PaymentMethods";
import Footer from "../../components/Footer/Footer";
import { getPaymentPageData } from "./PaymentPage_data";
import { recordBookingTransition } from "../FoodDrinksPage/BookingData.js";

function PaymentPage() {
  const navigate = useNavigate();
  const { movieSlug, eventSlug, seatSlug } = useParams();
  const contentSlug = movieSlug ?? eventSlug;
  const contentPath = eventSlug ? `/event/${contentSlug}` : `/movie/${contentSlug}`;
  const [pageData, setPageData] = useState(() => getPaymentPageData(movieSlug, eventSlug, seatSlug));
  const { booking, foodItems } = pageData;

  useEffect(() => {
    setPageData(getPaymentPageData(movieSlug, eventSlug, seatSlug));
  }, [movieSlug, eventSlug, seatSlug]);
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

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [activePaymentLabel, setActivePaymentLabel] = useState("");

  const ticketCounts = booking.ticketCounts || {};
  const ticketPrices = booking.ticketPrices || { adult: 0, senior: 0, child: 0 };
  const baseTicketAdult = ticketCounts.adult * ticketPrices.adult;
  const baseTicketSenior = ticketCounts.senior * ticketPrices.senior;
  const baseTicketChild = ticketCounts.child * ticketPrices.child;
  const subtotalTickets = baseTicketAdult + baseTicketSenior + baseTicketChild;

  const foodDrinks = foodItems.reduce((total, item) => {
    const price = Number.parseFloat(String(item.price).replace(/[^0-9.]/g, "")) || 0;
    return total + price * (item.count || item.quantity || 0);
  }, 0);
  const convenienceFee = booking.convenienceFee ?? (foodItems.length > 0 ? 20 : 0);
  const taxes = booking.taxes ?? Math.round((subtotalTickets + foodDrinks) * 0.1);
  const subtotalExtras = foodDrinks + convenienceFee + taxes;

  const baseTotal = subtotalTickets + subtotalExtras;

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

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    if (code === "EVENT500" || code === "WELCOME10" || code === "FAREC50") {
      let couponData = {};
      if (code === "EVENT500") couponData = { code, amount: 500, type: "fixed" };
      if (code === "WELCOME10") couponData = { code, amount: 10, type: "percentage" };
      if (code === "FAREC50") couponData = { code, amount: 250, type: "fixed" };

      setAppliedCoupon(couponData);
      setCouponError("");
    } else {
      setCouponError("Invalid code. Try 'EVENT500' or 'WELCOME10'");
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

    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
    }, 2200);
  };

  const handleViewTicket = () => {
    recordBookingTransition("payment", {
      ...booking,
      foodItems,
      ticketSubtotal: subtotalTickets,
      foodSubtotal: foodDrinks,
      convenienceFee,
      taxes,
      total: finalTotal,
      paymentMethod: activePaymentLabel,
    });
    navigate(`${contentPath}/seat/${seatSlug}/food-and-drinks/payment/ticket`);
  };

  return (
    <div className="PaymentPage_payment-page PaymentPage_all PaymentPage_div">
      <div className="PaymentPage_page-background PaymentPage_all PaymentPage_div"></div>

      <Navbar />

      <ProgressSteps currentPage="Payment" />

      <div className="PaymentPage_payment-content PaymentPage_all PaymentPage_div">
        <div className="PaymentPage_payment-left PaymentPage_all PaymentPage_div">
          <h1 className="PaymentPage_all PaymentPage_h1">Choose Payment Method</h1>
          <p className="PaymentPage_subtitle PaymentPage_all PaymentPage_p">Select an option below to expand and pay securely</p>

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

        <div className="PaymentPage_order-summary PaymentPage_all PaymentPage_div">
          <h2 className="PaymentPage_all PaymentPage_h2">Order Summary</h2>

          <h4 className="PaymentPage_all PaymentPage_h4">TICKETS</h4>

          <div className="PaymentPage_summary-row PaymentPage_all PaymentPage_div">
            <span className="PaymentPage_all PaymentPage_span">Adult × {ticketCounts.adult || 0}</span>
            <span className="PaymentPage_all PaymentPage_span">₹{baseTicketAdult.toLocaleString()}</span>
          </div>

          <div className="PaymentPage_summary-row PaymentPage_all PaymentPage_div">
            <span className="PaymentPage_all PaymentPage_span">Senior × {ticketCounts.senior || 0}</span>
            <span className="PaymentPage_all PaymentPage_span">₹{baseTicketSenior.toLocaleString()}</span>
          </div>

          <div className="PaymentPage_summary-row PaymentPage_all PaymentPage_div">
            <span className="PaymentPage_all PaymentPage_span">Child × {ticketCounts.child || 0}</span>
            <span className="PaymentPage_all PaymentPage_span">₹{baseTicketChild.toLocaleString()}</span>
          </div>

          <p className="PaymentPage_seats PaymentPage_all PaymentPage_p">Seats {booking.selectedSeats?.join(", ") || "None"}</p>

          <div className="PaymentPage_divider PaymentPage_all PaymentPage_div"></div>

          <h4 className="PaymentPage_all PaymentPage_h4">EXTRAS</h4>

          <div className="PaymentPage_summary-row PaymentPage_all PaymentPage_div">
            <span className="PaymentPage_all PaymentPage_span">Food & Drinks</span>
            <span className="PaymentPage_all PaymentPage_span">₹{foodDrinks.toLocaleString()}</span>
          </div>

          <div className="PaymentPage_summary-row PaymentPage_all PaymentPage_div">
            <span className="PaymentPage_all PaymentPage_span">Convenience Fee</span>
            <span className="PaymentPage_all PaymentPage_span">₹{convenienceFee.toLocaleString()}</span>
          </div>

          <div className="PaymentPage_summary-row PaymentPage_all PaymentPage_div">
            <span className="PaymentPage_all PaymentPage_span">Taxes</span>
            <span className="PaymentPage_all PaymentPage_span">₹{taxes.toLocaleString()}</span>
          </div>

          {redeemedCoins && (
            <div className="PaymentPage_summary-row PaymentPage_all PaymentPage_div" style={{ color: "#4ce094" }}>
              <span className="PaymentPage_all PaymentPage_span">Fare Coins Discount</span>
              <span className="PaymentPage_all PaymentPage_span">-₹199</span>
            </div>
          )}

          {appliedCoupon && (
            <div className="PaymentPage_summary-row PaymentPage_all PaymentPage_div" style={{ color: "#4ce094" }}>
              <span className="PaymentPage_all PaymentPage_span">Coupon ({appliedCoupon.code})</span>
              <span className="PaymentPage_all PaymentPage_span">-₹{couponDiscount.toLocaleString()}</span>
            </div>
          )}

          {/* Coupon input */}
          {!appliedCoupon ? (
            <div className="PaymentPage_coupon PaymentPage_all PaymentPage_div">
              <span className="PaymentPage_all PaymentPage_span">◇</span>
              <input className="PaymentPage_all PaymentPage_input"
                type="text"
                placeholder="Enter coupon code"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
              />
              <button className="PaymentPage_all PaymentPage_button" onClick={handleApplyCoupon}>Apply</button>
            </div>
          ) : (
            <div className="PaymentPage_applied-coupon-row PaymentPage_all PaymentPage_div">
              <span className="PaymentPage_all PaymentPage_span">✓ Coupon {appliedCoupon.code} Applied</span>
              <button className="PaymentPage_all PaymentPage_button" onClick={handleRemoveCoupon}>Remove</button>
            </div>
          )}

          {couponError && <p className="PaymentPage_coupon-err-msg PaymentPage_all PaymentPage_p">{couponError}</p>}

          <div
            className="PaymentPage_offers PaymentPage_all PaymentPage_div"
            onClick={() => {
              setCouponInput("EVENT500");
              handleApplyCoupon();
            }}
          >
            Check Offers →
          </div>

          <div className="PaymentPage_divider PaymentPage_all PaymentPage_div"></div>

          <div className="PaymentPage_total PaymentPage_all PaymentPage_div">
            <span className="PaymentPage_all PaymentPage_span">TOTAL</span>
            <strong className="PaymentPage_all PaymentPage_strong">₹{finalTotal.toLocaleString()}</strong>
          </div>

          <button
            className="PaymentPage_pay-button PaymentPage_all PaymentPage_button"
            onClick={() => handleInitiatePayment()}
          >
            Pay ₹{finalTotal.toLocaleString()}
          </button>
        </div>
      </div>

      {/* Gateway Overlay Modal */}
      {isProcessing && (
        <div className="PaymentPage_custom-modal-overlay PaymentPage_all PaymentPage_div">
          <div className="PaymentPage_processing-card PaymentPage_all PaymentPage_div">
            <div className="PaymentPage_modal-spinner PaymentPage_all PaymentPage_div"></div>
            <h3 className="PaymentPage_all PaymentPage_h3">Redirecting to Gateway...</h3>
            <p className="PaymentPage_all PaymentPage_p">Processing via {activePaymentLabel}</p>
          </div>
        </div>
      )}

      {/* Success Ticket Receipt Modal */}
      {paymentSuccess && (
        <div className="PaymentPage_custom-modal-overlay PaymentPage_all PaymentPage_div">
          <div className="PaymentPage_success-receipt-card PaymentPage_all PaymentPage_div">
            <div className="PaymentPage_success-check-badge PaymentPage_all PaymentPage_div">✓</div>
            <h2 className="PaymentPage_all PaymentPage_h2">Booking Confirmed!</h2>
            <p className="PaymentPage_all PaymentPage_p">Tickets booked successfully for Events Fare.</p>

            <div className="PaymentPage_receipt-details-box PaymentPage_all PaymentPage_div">
              <div className="PaymentPage_all PaymentPage_div"><span className="PaymentPage_all PaymentPage_span">Total Paid:</span> <strong className="PaymentPage_all PaymentPage_strong">₹{finalTotal.toLocaleString()}</strong></div>
              <div className="PaymentPage_all PaymentPage_div"><span className="PaymentPage_all PaymentPage_span">Payment Method:</span> <strong className="PaymentPage_all PaymentPage_strong">{activePaymentLabel}</strong></div>
              <div className="PaymentPage_all PaymentPage_div"><span className="PaymentPage_all PaymentPage_span">Booking ID:</span> <strong className="PaymentPage_all PaymentPage_strong">EVF-982415</strong></div>
              <div className="PaymentPage_all PaymentPage_div"><span className="PaymentPage_all PaymentPage_span">Seats:</span> <strong className="PaymentPage_all PaymentPage_strong">{booking.selectedSeats?.join(", ") || "None"}</strong></div>
            </div>

            <button className="PaymentPage_done-btn PaymentPage_all PaymentPage_button" onClick={handleViewTicket}>
              Close & View Ticket
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default PaymentPage;

