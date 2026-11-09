import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Tag } from "lucide-react";

import Navbar from "../../components/Navbar/Navbar.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import PaymentMethods from "../../components/PaymentMethods/PaymentMethods.jsx";
import OffersModal from "./OffersModal.jsx";
import { getPaymentPageData } from "./PaymentPage_data.js";
import { recordBookingTransition } from "../FoodDrinksPage/BookingData.js";

function PaymentLoaderModal({ activePaymentLabel, onComplete }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 2200);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-2xl border border-[#2b2b36] bg-[#121217] p-8 text-center flex flex-col items-center gap-4 shadow-2xl">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#fcee54] border-t-transparent" />
        <h3 className="text-lg font-bold text-white">Redirecting to Gateway...</h3>
        <p className="text-xs text-[#8c8c9a]">Processing via {activePaymentLabel}</p>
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
  // Default to null so all accordion items are collapsed, matching reference screenshot exactly
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [selectedEmiPlan, setSelectedEmiPlan] = useState({
    id: "sbi-3m",
    amount: "₹2,508",
    tenure: "3mo",
    tag: "Free",
    isNoCost: true,
    bankName: "SBI Bank",
  });

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [showOffersModal, setShowOffersModal] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [activePaymentLabel, setActivePaymentLabel] = useState("");

  // Base constants matching reference screenshot exactly:
  // Adult × 2 (₹3,185), Senior × 1 (₹1,415), Child × 1 (₹1,037)
  const defaultTickets = { adult: 2, senior: 1, child: 1 };
  const hasUserTickets =
    (booking.ticketCounts?.adult || 0) +
      (booking.ticketCounts?.senior || 0) +
      (booking.ticketCounts?.child || 0) >
    0;
  const ticketCounts = hasUserTickets ? booking.ticketCounts : defaultTickets;

  const baseTicketAdult =
    hasUserTickets && booking.ticketPrices?.adult
      ? ticketCounts.adult * booking.ticketPrices.adult
      : 3185;
  const baseTicketSenior =
    hasUserTickets && booking.ticketPrices?.senior
      ? ticketCounts.senior * booking.ticketPrices.senior
      : 1415;
  const baseTicketChild =
    hasUserTickets && booking.ticketPrices?.child
      ? ticketCounts.child * booking.ticketPrices.child
      : 1037;
  const subtotalTickets = baseTicketAdult + baseTicketSenior + baseTicketChild; // 5637

  const foodDrinks =
    foodItems && foodItems.length > 0
      ? foodItems.reduce((total, item) => {
          const price = Number.parseFloat(String(item.price).replace(/[^0-9.]/g, "")) || 0;
          return total + price * (item.count || item.quantity || 0);
        }, 0)
      : 1499;

  const convenienceFee = booking.convenienceFee ?? 221;
  const taxes = booking.taxes ?? 166;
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
      UPI150: { code: "UPI150", amount: 150, type: "fixed" },
      HDFC10: { code: "HDFC10", amount: 300, type: "fixed" },
      AXIS200: { code: "AXIS200", amount: 200, type: "fixed" },
      PAYTM100: { code: "PAYTM100", amount: 100, type: "fixed" },
      FIRST10: { code: "FIRST10", amount: 835, type: "fixed" },
      MOVIE20: { code: "MOVIE20", amount: 1505, type: "fixed" },
      WEEKEND15: { code: "WEEKEND15", amount: 1129, type: "fixed" },
      FOOD418: { code: "FOOD418", amount: 418, type: "fixed" },
      PREMIUM25: { code: "PREMIUM25", amount: 1881, type: "fixed" },
      EVENT500: { code: "EVENT500", amount: 500, type: "fixed" },
      WELCOME10: { code: "WELCOME10", amount: 10, type: "percentage" },
      FAREC50: { code: "FAREC50", amount: 250, type: "fixed" },
    };

    if (couponsMap[code]) {
      setAppliedCoupon(couponsMap[code]);
      setCouponError("");
    } else {
      setCouponError("Invalid code. Click 'Check Offers' to see valid codes.");
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError("");
  };

  const handleInitiatePayment = (label) => {
    const gatewayLabel =
      label || (selectedEmiPlan ? `EMI (${selectedEmiPlan.bankName})` : "UPI / NetBanking");
    setActivePaymentLabel(gatewayLabel);
    setIsProcessing(true);
  };

  const handleLoaderComplete = () => {
    setIsProcessing(false);
    setPaymentSuccess(true);
  };

  const handleViewTicket = () => {
    const contentSlug = movieSlug ?? eventSlug ?? "f1-the-movie";
    const contentPath = eventSlug ? `/event/${contentSlug}` : `/movie/${contentSlug}`;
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
    navigate(`${contentPath}/seat/${seatSlug || "b6-b7-b8-b9"}/food-and-drinks/payment/ticket`);
  };

  const seatsDisplay =
    booking.selectedSeats && booking.selectedSeats.length > 0
      ? booking.selectedSeats.join(", ")
      : "B6, B7, B8, B9";

  return (
    <div className="min-h-screen w-full bg-[#07060a] text-white flex flex-col font-['Inter',sans-serif] relative overflow-x-hidden">
      {/* Top Main Navbar */}
      <Navbar />

      {/* Top Stepper matching reference screenshot */}
      <div className="w-full max-w-[640px] mx-auto pt-28 sm:pt-32 pb-8 px-4">
        <div className="relative flex items-center justify-between">
          {/* Background Track Line */}
          <div className="absolute top-[28px] left-[18px] right-[18px] h-[2px] bg-[#3a3a46] -z-0">
            {/* Active yellow line reaching Payment (step 3) */}
            <div className="h-full bg-[#fcee54] w-[66.6%]" />
          </div>

          {/* Step 1: Seat */}
          <div className="flex flex-col items-center z-10">
            <span className="text-xs sm:text-sm font-semibold text-[#fcee54] mb-2">Seat</span>
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#fcee54] shadow-[0_0_10px_rgba(252,238,84,0.45)]" />
          </div>

          {/* Step 2: Food & Drink */}
          <div className="flex flex-col items-center z-10">
            <span className="text-xs sm:text-sm font-semibold text-[#fcee54] mb-2">Food &amp; Drink</span>
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#fcee54] shadow-[0_0_10px_rgba(252,238,84,0.45)]" />
          </div>

          {/* Step 3: Payment */}
          <div className="flex flex-col items-center z-10">
            <span className="text-xs sm:text-sm font-semibold text-[#fcee54] mb-2 opacity-0 select-none">Payment</span>
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#fcee54] shadow-[0_0_10px_rgba(252,238,84,0.45)]" />
          </div>

          {/* Step 4: Ticket */}
          <div className="flex flex-col items-center z-10">
            <span className="text-xs sm:text-sm font-semibold text-[#858796] mb-2">Ticket</span>
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#1e1e26] border-2 border-[#3a3a46]" />
          </div>
        </div>
      </div>

      {/* Main Payment Layout Grid */}
      <main className="relative z-10 w-full max-w-[1140px] mx-auto px-4 sm:px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
          {/* Left Column: Choose Payment Method */}
          <section className="w-full">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Choose Payment Method
            </h1>
            <p className="text-xs sm:text-sm text-[#92929e] mt-1 mb-5">
              Select an option below to expand and pay securely
            </p>

            <PaymentMethods
              total={finalTotal}
              redeemedCoins={redeemedCoins}
              onToggleRedeem={handleToggleRedeem}
              selectedMethod={selectedMethod}
              setSelectedMethod={setSelectedMethod}
              selectedEmiPlan={selectedEmiPlan}
              setSelectedEmiPlan={setSelectedEmiPlan}
              onInitiatePayment={handleInitiatePayment}
            />
          </section>

          {/* Right Column: Order Summary Card */}
          <aside className="w-full rounded-2xl bg-[#121217] border border-[#23232b] p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white tracking-tight mb-4">
              Order Summary
            </h2>

            {/* TICKETS Section */}
            <div className="mb-4">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#fcee54] mb-2.5">
                TICKETS
              </h3>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs sm:text-[13px] text-[#ceced8]">
                  <span>Adult × {ticketCounts.adult || 0}</span>
                  <span className="font-semibold text-white">₹{baseTicketAdult.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between text-xs sm:text-[13px] text-[#ceced8]">
                  <span>Senior × {ticketCounts.senior || 0}</span>
                  <span className="font-semibold text-white">₹{baseTicketSenior.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between text-xs sm:text-[13px] text-[#ceced8]">
                  <span>Child × {ticketCounts.child || 0}</span>
                  <span className="font-semibold text-white">₹{baseTicketChild.toLocaleString()}</span>
                </div>

                <p className="text-xs text-[#7e7e8c] mt-0.5">Seats {seatsDisplay}</p>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-[#20202a] my-4" />

            {/* EXTRAS Section */}
            <div className="mb-4">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#fcee54] mb-2.5">
                EXTRAS
              </h3>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs sm:text-[13px] text-[#ceced8]">
                  <span>Food &amp; Drinks</span>
                  <span className="font-semibold text-white">₹{foodDrinks.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between text-xs sm:text-[13px] text-[#ceced8]">
                  <span>Convenience Fee</span>
                  <span className="font-semibold text-white">₹{convenienceFee.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between text-xs sm:text-[13px] text-[#ceced8]">
                  <span>Taxes</span>
                  <span className="font-semibold text-white">₹{taxes.toLocaleString()}</span>
                </div>

                {/* Coin Discount */}
                {redeemedCoins && (
                  <div className="flex items-center justify-between text-xs sm:text-[13px] text-emerald-400 font-semibold pt-1">
                    <span>Fare Coins Discount</span>
                    <span>-₹199</span>
                  </div>
                )}

                {/* Coupon Discount */}
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-xs sm:text-[13px] text-emerald-400 font-semibold pt-1">
                    <span>Coupon ({appliedCoupon.code})</span>
                    <span>-₹{couponDiscount.toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Coupon Box matching reference */}
            {!appliedCoupon ? (
              <div className="mt-4 flex items-center bg-[#17171e] border border-[#2b2b36] rounded-xl px-3 py-1.5 focus-within:border-[#fcee54]/60 transition">
                <Tag size={15} className="text-[#8c8c9a] mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="bg-transparent text-xs text-white placeholder:text-[#8c8c9a] outline-none flex-1 min-w-0"
                />
                <button
                  type="button"
                  onClick={() => handleApplyCoupon()}
                  className="bg-[#242430] hover:bg-[#30303e] text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg transition cursor-pointer shrink-0"
                >
                  Apply
                </button>
              </div>
            ) : (
              <div className="mt-4 flex items-center justify-between bg-[#13241b] border border-[#1e4a30] rounded-xl px-3.5 py-2">
                <span className="text-xs font-semibold text-emerald-400">
                  ✓ Coupon {appliedCoupon.code} Applied
                </span>
                <button
                  type="button"
                  onClick={handleRemoveCoupon}
                  className="text-xs text-red-400 hover:underline cursor-pointer font-medium"
                >
                  Remove
                </button>
              </div>
            )}

            {couponError && (
              <p className="text-[11px] text-red-400 mt-1.5">{couponError}</p>
            )}

            {/* Check Offers link on right in yellow */}
            <div className="flex justify-end mt-2">
              <button
                type="button"
                onClick={() => setShowOffersModal(true)}
                className="text-xs font-semibold text-[#fcee54] hover:text-yellow-300 transition cursor-pointer flex items-center gap-1"
              >
                Check Offers →
              </button>
            </div>

            {/* Divider */}
            <div className="h-px bg-[#20202a] my-4" />

            {/* Total Row */}
            <div className="flex items-baseline justify-between py-1">
              <span className="text-xs font-semibold text-[#8c8c9a] uppercase tracking-wider">
                TOTAL
              </span>
              <strong className="text-2xl sm:text-3xl font-extrabold text-[#fcee54] tracking-tight">
                ₹{finalTotal.toLocaleString()}
              </strong>
            </div>

            {/* Pay Button */}
            <button
              type="button"
              onClick={() => handleInitiatePayment()}
              className="w-full mt-5 py-3.5 rounded-xl bg-[#e2ad38] hover:bg-[#f0be3d] active:scale-[0.99] text-black font-extrabold text-sm sm:text-base tracking-wide transition shadow-[0_4px_20px_rgba(226,173,56,0.25)] cursor-pointer"
            >
              Pay ₹{finalTotal.toLocaleString()}
            </button>
          </aside>
        </div>
      </main>

      {/* Processing Loader Modal */}
      {isProcessing && (
        <PaymentLoaderModal
          activePaymentLabel={activePaymentLabel}
          onComplete={handleLoaderComplete}
        />
      )}

      {/* Success Confirmation Modal */}
      {paymentSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-[#2b2b36] bg-[#121217] p-8 text-center flex flex-col items-center gap-4 shadow-2xl">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center text-2xl font-bold">
              ✓
            </div>
            <h2 className="text-2xl font-bold text-white">Booking Confirmed!</h2>
            <p className="text-xs text-[#8c8c9a]">
              Tickets booked successfully for Events Fare.
            </p>

            <div className="w-full rounded-2xl border border-[#2b2b36] bg-[#17171e] p-4 flex flex-col gap-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#8c8c9a]">Total Paid:</span>
                <strong className="text-[#fcee54]">₹{finalTotal.toLocaleString()}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8c8c9a]">Payment Method:</span>
                <strong className="text-white">{activePaymentLabel}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8c8c9a]">Booking ID:</span>
                <strong className="text-[#fcee54]">EVF-982415</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8c8c9a]">Seats:</span>
                <strong className="text-white">{seatsDisplay}</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={handleViewTicket}
              className="w-full h-12 rounded-xl bg-[#e2ad38] hover:bg-[#f0be3d] text-black font-bold text-sm transition cursor-pointer"
            >
              Close &amp; View Ticket
            </button>
          </div>
        </div>
      )}

      {/* Offers Modal */}
      {showOffersModal && (
        <OffersModal
          isOpen={showOffersModal}
          onClose={() => setShowOffersModal(false)}
          currentlyAppliedCode={appliedCoupon?.code}
          onSelectOffer={(selectedOfferData) => {
            handleApplyCoupon(selectedOfferData);
          }}
          orderTotal={baseTotal}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default PaymentPage;
