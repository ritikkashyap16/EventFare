import { useNavigate } from "react-router-dom";
import "./CancellationSuccess.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

// SVG Icons
const DoubleCheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffff4a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
    <polyline points="15 6 9 12" />
  </svg>
);

const CheckStepIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0b0b10" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function CancellationSuccess({ embedded = false, onClose }) {
  const navigate = useNavigate();

  return (
    <div className={`CancellationSuccess_cancellation-success-page CancellationSuccess_all CancellationSuccess_div${embedded ? " CancellationSuccess_embedded" : ""}`}>
      {!embedded && <Navbar />}

      <main className="CancellationSuccess_cancellation-success-wrapper CancellationSuccess_all CancellationSuccess_main">
        {/* Top Success Badge */}
        <div className="CancellationSuccess_success-badge-circle CancellationSuccess_all CancellationSuccess_div">
          <div className="CancellationSuccess_inner-check-icon CancellationSuccess_all CancellationSuccess_div">
            <DoubleCheckIcon />
          </div>
        </div>

        <h1 className="CancellationSuccess_success-headline CancellationSuccess_all CancellationSuccess_h1">Cancellation Successful</h1>

        <p className="CancellationSuccess_success-subtext CancellationSuccess_all CancellationSuccess_p">
          Your ticket has been cancelled and a refund of <strong className="CancellationSuccess_all CancellationSuccess_strong">₹620</strong> is being processed.
        </p>

        {/* Card 1: Refund Summary */}
        <div className="CancellationSuccess_success-card refund-summary-card CancellationSuccess_all CancellationSuccess_div">
          <h3 className="CancellationSuccess_card-title CancellationSuccess_all CancellationSuccess_h3">Refund Summary</h3>

          <div className="CancellationSuccess_summary-list CancellationSuccess_all CancellationSuccess_div">
            <div className="CancellationSuccess_summary-row CancellationSuccess_all CancellationSuccess_div">
              <span className="CancellationSuccess_summary-label CancellationSuccess_all CancellationSuccess_span">Booking ID</span>
              <span className="CancellationSuccess_summary-value CancellationSuccess_font-white CancellationSuccess_all CancellationSuccess_span">EF-20250703</span>
            </div>

            <div className="CancellationSuccess_summary-divider CancellationSuccess_all CancellationSuccess_div"></div>

            <div className="CancellationSuccess_summary-row CancellationSuccess_all CancellationSuccess_div">
              <span className="CancellationSuccess_summary-label CancellationSuccess_all CancellationSuccess_span">Refund amount</span>
              <span className="CancellationSuccess_summary-value CancellationSuccess_font-yellow CancellationSuccess_all CancellationSuccess_span">₹620</span>
            </div>

            <div className="CancellationSuccess_summary-divider CancellationSuccess_all CancellationSuccess_div"></div>

            <div className="CancellationSuccess_summary-row CancellationSuccess_all CancellationSuccess_div">
              <span className="CancellationSuccess_summary-label CancellationSuccess_all CancellationSuccess_span">Refund mode</span>
              <span className="CancellationSuccess_summary-value CancellationSuccess_font-white CancellationSuccess_all CancellationSuccess_span">EF Cash</span>
            </div>

            <div className="CancellationSuccess_summary-divider CancellationSuccess_all CancellationSuccess_div"></div>

            <div className="CancellationSuccess_summary-row CancellationSuccess_all CancellationSuccess_div">
              <span className="CancellationSuccess_summary-label CancellationSuccess_all CancellationSuccess_span">Expected by</span>
              <span className="CancellationSuccess_summary-value CancellationSuccess_font-white CancellationSuccess_all CancellationSuccess_span">3–5 working days</span>
            </div>
          </div>
        </div>

        {/* Card 2: Refund Timeline */}
        <div className="CancellationSuccess_success-card refund-timeline-card CancellationSuccess_all CancellationSuccess_div">
          <h3 className="CancellationSuccess_card-title CancellationSuccess_all CancellationSuccess_h3">Refund Timeline</h3>

          <div className="CancellationSuccess_timeline-stepper-list CancellationSuccess_all CancellationSuccess_div">
            {/* Step 1 */}
            <div className="CancellationSuccess_timeline-step completed CancellationSuccess_all CancellationSuccess_div">
              <div className="CancellationSuccess_timeline-marker CancellationSuccess_all CancellationSuccess_div">
                <div className="CancellationSuccess_step-circle CancellationSuccess_active-circle CancellationSuccess_all CancellationSuccess_div">
                  <CheckStepIcon />
                </div>
                <div className="CancellationSuccess_step-line CancellationSuccess_active-line CancellationSuccess_all CancellationSuccess_div"></div>
              </div>
              <div className="CancellationSuccess_step-content CancellationSuccess_all CancellationSuccess_div">
                <h4 className="CancellationSuccess_step-title CancellationSuccess_font-active CancellationSuccess_all CancellationSuccess_h4">Cancellation request received</h4>
                <span className="CancellationSuccess_step-time CancellationSuccess_all CancellationSuccess_span">Today, 3:45 PM</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="CancellationSuccess_timeline-step completed CancellationSuccess_all CancellationSuccess_div">
              <div className="CancellationSuccess_timeline-marker CancellationSuccess_all CancellationSuccess_div">
                <div className="CancellationSuccess_step-circle CancellationSuccess_active-circle CancellationSuccess_all CancellationSuccess_div">
                  <CheckStepIcon />
                </div>
                <div className="CancellationSuccess_step-line CancellationSuccess_inactive-line CancellationSuccess_all CancellationSuccess_div"></div>
              </div>
              <div className="CancellationSuccess_step-content CancellationSuccess_all CancellationSuccess_div">
                <h4 className="CancellationSuccess_step-title CancellationSuccess_font-active CancellationSuccess_all CancellationSuccess_h4">Refund initiated</h4>
                <span className="CancellationSuccess_step-time CancellationSuccess_all CancellationSuccess_span">Today, 3:46 PM</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="CancellationSuccess_timeline-step pending CancellationSuccess_all CancellationSuccess_div">
              <div className="CancellationSuccess_timeline-marker CancellationSuccess_all CancellationSuccess_div">
                <div className="CancellationSuccess_step-circle CancellationSuccess_inactive-circle CancellationSuccess_all CancellationSuccess_div"></div>
                <div className="CancellationSuccess_step-line CancellationSuccess_inactive-line CancellationSuccess_all CancellationSuccess_div"></div>
              </div>
              <div className="CancellationSuccess_step-content CancellationSuccess_all CancellationSuccess_div">
                <h4 className="CancellationSuccess_step-title CancellationSuccess_font-inactive CancellationSuccess_all CancellationSuccess_h4">Refund processing</h4>
                <span className="CancellationSuccess_step-time CancellationSuccess_font-subtle CancellationSuccess_all CancellationSuccess_span">3–5 working days</span>
              </div>
            </div>

            {/* Step 4 */}
            <div className="CancellationSuccess_timeline-step pending no-line CancellationSuccess_all CancellationSuccess_div">
              <div className="CancellationSuccess_timeline-marker CancellationSuccess_all CancellationSuccess_div">
                <div className="CancellationSuccess_step-circle CancellationSuccess_inactive-circle CancellationSuccess_all CancellationSuccess_div"></div>
              </div>
              <div className="CancellationSuccess_step-content CancellationSuccess_all CancellationSuccess_div">
                <h4 className="CancellationSuccess_step-title CancellationSuccess_font-inactive CancellationSuccess_all CancellationSuccess_h4">Amount credited</h4>
                <span className="CancellationSuccess_step-time CancellationSuccess_font-subtle CancellationSuccess_all CancellationSuccess_span">EF Cash / Bank account</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          className="CancellationSuccess_btn-back-to-bookings CancellationSuccess_all CancellationSuccess_button"
          onClick={onClose || (() => navigate("/profile"))}
        >
          Back to Bookings
        </button>
      </main>

      {!embedded && <Footer />}
    </div>
  );
}
