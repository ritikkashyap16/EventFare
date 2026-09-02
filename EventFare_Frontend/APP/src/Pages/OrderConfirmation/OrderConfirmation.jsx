import { useState } from "react";
import "./OrderConfirmation.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import moviePoster from "../../assets/Dummyposter2.jpg";

// Download SVG Icon
const DownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

// Share SVG Icon
const ShareIcon = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

// Warning SVG Icon
const WarningIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

// Realistic QR Code SVG Component matching reference image
const QRCodeSVG = () => (
  <svg width="145" height="145" viewBox="0 0 145 145" fill="none" style={{ background: "#ffffff", padding: "10px", borderRadius: "8px" }}>
    <rect width="145" height="145" fill="white" />
    {/* Top-Left Position Square */}
    <rect x="12" y="12" width="36" height="36" fill="black" />
    <rect x="18" y="18" width="24" height="24" fill="white" />
    <rect x="24" y="24" width="12" height="12" fill="black" />

    {/* Top-Right Position Square */}
    <rect x="97" y="12" width="36" height="36" fill="black" />
    <rect x="103" y="18" width="24" height="24" fill="white" />
    <rect x="109" y="24" width="12" height="12" fill="black" />

    {/* Bottom-Left Position Square */}
    <rect x="12" y="97" width="36" height="36" fill="black" />
    <rect x="18" y="103" width="24" height="24" fill="white" />
    <rect x="24" y="109" width="12" height="12" fill="black" />

    {/* Random QR Pattern Dots matching reference image */}
    <rect x="54" y="12" width="6" height="6" fill="black" />
    <rect x="66" y="12" width="12" height="6" fill="black" />
    <rect x="84" y="12" width="6" height="6" fill="black" />

    <rect x="54" y="24" width="12" height="6" fill="black" />
    <rect x="72" y="24" width="6" height="6" fill="black" />
    <rect x="84" y="24" width="6" height="12" fill="black" />

    <rect x="54" y="36" width="6" height="12" fill="black" />
    <rect x="66" y="36" width="12" height="6" fill="black" />
    <rect x="84" y="42" width="12" height="6" fill="black" />

    <rect x="12" y="54" width="18" height="6" fill="black" />
    <rect x="36" y="54" width="12" height="6" fill="black" />
    <rect x="54" y="54" width="6" height="18" fill="black" />
    <rect x="66" y="54" width="12" height="6" fill="black" />
    <rect x="84" y="54" width="6" height="6" fill="black" />
    <rect x="97" y="54" width="18" height="6" fill="black" />
    <rect x="121" y="54" width="12" height="6" fill="black" />

    <rect x="12" y="66" width="6" height="12" fill="black" />
    <rect x="24" y="66" width="12" height="6" fill="black" />
    <rect x="42" y="66" width="6" height="12" fill="black" />
    <rect x="66" y="66" width="6" height="12" fill="black" />
    <rect x="78" y="66" width="18" height="6" fill="black" />
    <rect x="103" y="66" width="12" height="6" fill="black" />
    <rect x="121" y="66" width="12" height="12" fill="black" />

    <rect x="18" y="78" width="12" height="6" fill="black" />
    <rect x="36" y="78" width="6" height="12" fill="black" />
    <rect x="54" y="78" width="18" height="6" fill="black" />
    <rect x="78" y="78" width="6" height="12" fill="black" />
    <rect x="97" y="78" width="18" height="6" fill="black" />

    <rect x="54" y="90" width="6" height="12" fill="black" />
    <rect x="66" y="90" width="12" height="6" fill="black" />
    <rect x="84" y="90" width="12" height="12" fill="black" />
    <rect x="103" y="90" width="6" height="18" fill="black" />
    <rect x="115" y="90" width="18" height="6" fill="black" />

    <rect x="54" y="109" width="12" height="6" fill="black" />
    <rect x="72" y="109" width="6" height="12" fill="black" />
    <rect x="84" y="109" width="12" height="6" fill="black" />
    <rect x="115" y="109" width="12" height="12" fill="black" />

    <rect x="54" y="121" width="18" height="12" fill="black" />
    <rect x="78" y="121" width="12" height="12" fill="black" />
    <rect x="97" y="121" width="12" height="12" fill="black" />
  </svg>
);

export default function OrderConfirmation({ embedded = false, onCancel }) {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [isCancelled, setIsCancelled] = useState(false);

  const handleCancelTicket = () => {
    if (onCancel) {
      onCancel();
      return;
    }
    setShowCancelModal(true);
  };

  const confirmCancel = () => {
    setIsCancelled(true);
    setShowCancelModal(false);
  };

  return (
    <div className={`OrderConfirmation_order-confirmation-page OrderConfirmation_all OrderConfirmation_div${embedded ? " OrderConfirmation_embedded" : ""}`}>
      {!embedded && <Navbar />}

      <div className="OrderConfirmation_confirmation-container-wrapper OrderConfirmation_all OrderConfirmation_div">
        <div className="OrderConfirmation_confirmation-card OrderConfirmation_all OrderConfirmation_div">
          {/* Main 2-Column Grid */}
          <div className="OrderConfirmation_confirmation-grid OrderConfirmation_all OrderConfirmation_div">

            {/* LEFT COLUMN */}
            <div className="OrderConfirmation_confirmation-left OrderConfirmation_all OrderConfirmation_div">

              {/* 1. Movie / Event Card */}
              <div className="OrderConfirmation_movie-summary-card OrderConfirmation_all OrderConfirmation_div">
                <div className="OrderConfirmation_movie-poster-wrap OrderConfirmation_all OrderConfirmation_div">
                  <img
                    src={moviePoster}
                    alt="F1 The Movie (2025)"
                    className="OrderConfirmation_movie-poster-img OrderConfirmation_all OrderConfirmation_img"
                  />
                  <div className="OrderConfirmation_poster-gradient-overlay OrderConfirmation_all OrderConfirmation_div"></div>
                </div>

                <div className="OrderConfirmation_movie-details-content OrderConfirmation_all OrderConfirmation_div">
                  <h2 className="OrderConfirmation_movie-title OrderConfirmation_all OrderConfirmation_h2">F1 The Movie (2025)</h2>
                  <p className="OrderConfirmation_movie-duration OrderConfirmation_all OrderConfirmation_p">2h 35m</p>

                  <div className="OrderConfirmation_venue-info-box OrderConfirmation_all OrderConfirmation_div">
                    <h4 className="OrderConfirmation_venue-name OrderConfirmation_all OrderConfirmation_h4">Regal Gallery Place</h4>
                    <p className="OrderConfirmation_venue-address OrderConfirmation_all OrderConfirmation_p">701 Seventh Street Northwest, Washington, DC</p>
                  </div>
                </div>

                {/* Date / Time / Seats Grid */}
                <div className="OrderConfirmation_show-grid-row OrderConfirmation_all OrderConfirmation_div">
                  <div className="OrderConfirmation_show-grid-col OrderConfirmation_all OrderConfirmation_div">
                    <span className="OrderConfirmation_grid-label OrderConfirmation_all OrderConfirmation_span">Date</span>
                    <strong className="OrderConfirmation_grid-value OrderConfirmation_all OrderConfirmation_strong">8 Jul</strong>
                  </div>
                  <div className="OrderConfirmation_show-grid-col OrderConfirmation_all OrderConfirmation_div">
                    <span className="OrderConfirmation_grid-label OrderConfirmation_all OrderConfirmation_span">Time</span>
                    <strong className="OrderConfirmation_grid-value OrderConfirmation_all OrderConfirmation_strong">10:30 AM</strong>
                  </div>
                  <div className="OrderConfirmation_show-grid-col no-border OrderConfirmation_all OrderConfirmation_div">
                    <span className="OrderConfirmation_grid-label OrderConfirmation_all OrderConfirmation_span">Seats</span>
                    <strong className="OrderConfirmation_grid-value OrderConfirmation_all OrderConfirmation_strong">B6, B7, B8, B9</strong>
                  </div>
                </div>
              </div>

              {/* 2. Order Number & QR Code Card */}
              <div className="OrderConfirmation_qr-code-card OrderConfirmation_all OrderConfirmation_div">
                <p className="OrderConfirmation_order-number-text OrderConfirmation_all OrderConfirmation_p">
                  Order Number: <span className="OrderConfirmation_all OrderConfirmation_span">WXM6TZR</span>
                </p>
                <div className="OrderConfirmation_qr-graphic-container OrderConfirmation_all OrderConfirmation_div">
                  <QRCodeSVG />
                </div>
              </div>

              {/* 3. Important Disclaimer Card */}
              <div className="OrderConfirmation_important-disclaimer-card OrderConfirmation_all OrderConfirmation_div">
                <div className="OrderConfirmation_disclaimer-header OrderConfirmation_all OrderConfirmation_div">
                  <WarningIcon />
                  <span className="OrderConfirmation_all OrderConfirmation_span">Important</span>
                </div>
                <p className="OrderConfirmation_disclaimer-text OrderConfirmation_all OrderConfirmation_p">
                  Cancellation charges may apply as per the event's refund policy. Refund will be processed within 3–5 working days.
                </p>
              </div>

            </div>

            {/* RIGHT COLUMN */}
            <div className="OrderConfirmation_confirmation-right OrderConfirmation_all OrderConfirmation_div">

              {/* Customer Details */}
              <div className="OrderConfirmation_section-block OrderConfirmation_all OrderConfirmation_div">
                <div className="OrderConfirmation_section-header-row OrderConfirmation_all OrderConfirmation_div">
                  <h3 className="OrderConfirmation_section-title OrderConfirmation_all OrderConfirmation_h3">Customer Details</h3>
                  <div className="OrderConfirmation_payment-pill-badge OrderConfirmation_all OrderConfirmation_div">
                    Payment <span className="OrderConfirmation_pill-method OrderConfirmation_all OrderConfirmation_span">Gpay • • • 3421</span>
                  </div>
                </div>

                <div className="OrderConfirmation_customer-info-list OrderConfirmation_all OrderConfirmation_div">
                  <div className="OrderConfirmation_info-row OrderConfirmation_all OrderConfirmation_div">
                    <span className="OrderConfirmation_info-key OrderConfirmation_all OrderConfirmation_span">Name:</span>
                    <span className="OrderConfirmation_info-val OrderConfirmation_all OrderConfirmation_span">Chandrika</span>
                  </div>
                  <div className="OrderConfirmation_info-row OrderConfirmation_all OrderConfirmation_div">
                    <span className="OrderConfirmation_info-key OrderConfirmation_all OrderConfirmation_span">Contact number:</span>
                    <span className="OrderConfirmation_info-val OrderConfirmation_all OrderConfirmation_span">713 215 8779</span>
                  </div>
                  <div className="OrderConfirmation_info-row OrderConfirmation_all OrderConfirmation_div">
                    <span className="OrderConfirmation_info-key OrderConfirmation_all OrderConfirmation_span">Email Address:</span>
                    <span className="OrderConfirmation_info-val OrderConfirmation_all OrderConfirmation_span">chandrika@gmail.com</span>
                  </div>
                  <div className="OrderConfirmation_info-row OrderConfirmation_all OrderConfirmation_div">
                    <span className="OrderConfirmation_info-key OrderConfirmation_all OrderConfirmation_span">Billing ID:</span>
                    <span className="OrderConfirmation_info-val OrderConfirmation_all OrderConfirmation_span">EF-20250703</span>
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="OrderConfirmation_section-block OrderConfirmation_all OrderConfirmation_div">
                <h3 className="OrderConfirmation_section-title OrderConfirmation_all OrderConfirmation_h3">Order Details</h3>

                <div className="OrderConfirmation_tickets-section OrderConfirmation_all OrderConfirmation_div">
                  <h4 className="OrderConfirmation_ticket-category-title OrderConfirmation_all OrderConfirmation_h4">Tickets (4)</h4>
                  <div className="OrderConfirmation_price-line-item OrderConfirmation_all OrderConfirmation_div">
                    <span className="OrderConfirmation_all OrderConfirmation_span">Adult Tickets (2) :</span>
                    <strong className="OrderConfirmation_all OrderConfirmation_strong">$38.14</strong>
                  </div>
                  <div className="OrderConfirmation_price-line-item OrderConfirmation_all OrderConfirmation_div">
                    <span className="OrderConfirmation_all OrderConfirmation_span">Senior (1) :</span>
                    <strong className="OrderConfirmation_all OrderConfirmation_strong">$16.95</strong>
                  </div>
                  <div className="OrderConfirmation_price-line-item OrderConfirmation_all OrderConfirmation_div">
                    <span className="OrderConfirmation_all OrderConfirmation_span">Child (1) :</span>
                    <strong className="OrderConfirmation_all OrderConfirmation_strong">$12.42</strong>
                  </div>
                </div>

                <div className="OrderConfirmation_horizontal-line-divider OrderConfirmation_all OrderConfirmation_div"></div>

                <div className="OrderConfirmation_price-line-item OrderConfirmation_highlighted-category OrderConfirmation_all OrderConfirmation_div">
                  <span className="OrderConfirmation_cyan-text-title OrderConfirmation_all OrderConfirmation_span">Food & Drinks</span>
                  <strong className="OrderConfirmation_white-bold-price OrderConfirmation_all OrderConfirmation_strong">$22.35</strong>
                </div>

                <div className="OrderConfirmation_horizontal-line-divider OrderConfirmation_all OrderConfirmation_div"></div>

                <div className="OrderConfirmation_price-line-item OrderConfirmation_all OrderConfirmation_div">
                  <span className="OrderConfirmation_all OrderConfirmation_span">Convenience Fee</span>
                  <strong className="OrderConfirmation_all OrderConfirmation_strong">$2.65</strong>
                </div>
                <div className="OrderConfirmation_price-line-item OrderConfirmation_all OrderConfirmation_div">
                  <span className="OrderConfirmation_all OrderConfirmation_span">Taxes</span>
                  <strong className="OrderConfirmation_all OrderConfirmation_strong">$1.99</strong>
                </div>

                <div className="OrderConfirmation_horizontal-line-divider OrderConfirmation_all OrderConfirmation_div"></div>

                {/* Total */}
                <div className="OrderConfirmation_total-price-row OrderConfirmation_all OrderConfirmation_div">
                  <span className="OrderConfirmation_total-label OrderConfirmation_all OrderConfirmation_span">TOTAL</span>
                  <span className="OrderConfirmation_total-amount OrderConfirmation_all OrderConfirmation_span">$80.32</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="OrderConfirmation_action-buttons-wrap OrderConfirmation_all OrderConfirmation_div">
                <div className="OrderConfirmation_top-action-grid OrderConfirmation_all OrderConfirmation_div">
                  <button className="OrderConfirmation_btn-yellow-download OrderConfirmation_all OrderConfirmation_button" onClick={() => alert("Downloading ticket PDF...")}>
                    <DownloadIcon />
                    <span className="OrderConfirmation_all OrderConfirmation_span">Download</span>
                  </button>
                  <button className="OrderConfirmation_btn-dark-share OrderConfirmation_all OrderConfirmation_button" onClick={() => alert("Share link copied to clipboard!")}>
                    <ShareIcon />
                    <span className="OrderConfirmation_all OrderConfirmation_span">Share</span>
                  </button>
                </div>

                <button
                  className={`OrderConfirmation_btn-red-cancel ${isCancelled ? "OrderConfirmation_disabled" : ""} OrderConfirmation_all OrderConfirmation_button`}
                  onClick={handleCancelTicket}
                  OrderConfirmation_disabled={isCancelled}
                >
                  {isCancelled ? "Ticket Cancelled" : "Cancel Ticket"}
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Cancellation Confirmation Modal */}
      {showCancelModal && (
        <div className="OrderConfirmation_cancel-modal-backdrop OrderConfirmation_all OrderConfirmation_div">
          <div className="OrderConfirmation_cancel-modal-card OrderConfirmation_all OrderConfirmation_div">
            <h3 className="OrderConfirmation_all OrderConfirmation_h3">Cancel Ticket Booking?</h3>
            <p className="OrderConfirmation_all OrderConfirmation_p">
              Are you sure you want to cancel your tickets for <strong className="OrderConfirmation_all OrderConfirmation_strong">F1 The Movie (2025)</strong>? Refund of $80.32 will be processed per event terms.
            </p>
            <div className="OrderConfirmation_modal-btn-row OrderConfirmation_all OrderConfirmation_div">
              <button className="OrderConfirmation_modal-btn-stay OrderConfirmation_all OrderConfirmation_button" onClick={() => setShowCancelModal(false)}>
                Keep Ticket
              </button>
              <button className="OrderConfirmation_modal-btn-confirm OrderConfirmation_all OrderConfirmation_button" onClick={confirmCancel}>
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}

      {!embedded && <Footer />}
    </div>
  );
}

