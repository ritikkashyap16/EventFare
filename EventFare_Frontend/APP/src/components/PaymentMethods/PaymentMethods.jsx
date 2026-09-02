import { useState } from "react";

const methods = [
  { id: "upi", title: "UPI", description: "Pay using any UPI app" },
  { id: "card", title: "Credit / Debit Card", description: "Visa, Mastercard, RuPay and more" },
  { id: "netbanking", title: "Net Banking", description: "Pay directly from your bank" },
  { id: "wallet", title: "Wallets", description: "Use your preferred digital wallet" },
  { id: "emi", title: "EMI", description: "Flexible monthly payment plans" },
];

const banks = ["SBI Bank", "HDFC Bank", "ICICI Bank", "Axis Bank"];

export default function PaymentMethods({ redeemedCoins, onToggleRedeem, selectedMethod, setSelectedMethod, selectedEmiPlan, setSelectedEmiPlan, onInitiatePayment }) {
  const [upiValue, setUpiValue] = useState("");

  return (
    <div className="PaymentPage_all PaymentPage_div">
      <div className="PaymentPage_fare-coins PaymentPage_all PaymentPage_div">
        <div className="PaymentPage_all PaymentPage_div">
          <h3 className="PaymentPage_all PaymentPage_h3">Fare Coins <span className="PaymentPage_all PaymentPage_span">199 available</span></h3>
          <p className="PaymentPage_all PaymentPage_p">Redeem coins to save on this booking</p>
        </div>
        <button type="button" className="PaymentPage_all PaymentPage_button" onClick={onToggleRedeem}>{redeemedCoins ? "Redeemed" : "Redeem 199"}</button>
      </div>
      <div className="PaymentPage_payment-methods PaymentPage_all PaymentPage_div">
        {methods.map((method) => {
          const isExpanded = selectedMethod === method.id;
          return (
            <div className={`PaymentPage_method${isExpanded ? " PaymentPage_expanded" : ""} PaymentPage_all PaymentPage_div`} key={method.id}>
              <button type="button" className="PaymentPage_method-row PaymentPage_all PaymentPage_button" onClick={() => setSelectedMethod(method.id)}>
                <span className="PaymentPage_method-icon PaymentPage_all PaymentPage_span">{method.id === "upi" ? "U" : method.id === "card" ? "C" : method.id === "emi" ? "E" : "N"}</span>
                <span className="PaymentPage_all PaymentPage_span"><h3 className="PaymentPage_all PaymentPage_h3">{method.title}</h3><p className="PaymentPage_all PaymentPage_p">{method.description}</p></span>
                <span className="PaymentPage_all PaymentPage_span">{isExpanded ? "⌃" : "⌄"}</span>
              </button>
              {isExpanded && <div className="PaymentPage_method-expand-body PaymentPage_all PaymentPage_div">
                {method.id === "upi" && <div className="PaymentPage_upi-input-box PaymentPage_all PaymentPage_div"><input className="PaymentPage_all PaymentPage_input" value={upiValue} onChange={(event) => setUpiValue(event.target.value)} placeholder="Enter UPI ID" /><button type="button" className="PaymentPage_all PaymentPage_button" onClick={() => onInitiatePayment("UPI")}>Verify & Pay</button></div>}
                {method.id === "card" && <div className="PaymentPage_card-form-grid PaymentPage_all PaymentPage_div"><input className="PaymentPage_all PaymentPage_input" placeholder="Card number" inputMode="numeric" /><div className="PaymentPage_two-col PaymentPage_all PaymentPage_div"><input className="PaymentPage_all PaymentPage_input" placeholder="MM / YY" /><input className="PaymentPage_all PaymentPage_input" placeholder="CVV" /></div><button type="button" className="PaymentPage_expand-pay-btn PaymentPage_all PaymentPage_button" onClick={() => onInitiatePayment("Card")}>Pay securely</button></div>}
                {method.id === "netbanking" && <div className="PaymentPage_all PaymentPage_div"><input className="PaymentPage_bank-search-bar PaymentPage_all PaymentPage_input" placeholder="Search your bank" /><div className="PaymentPage_popular-banks-flex PaymentPage_all PaymentPage_div">{banks.map((bank) => <button type="button" className="PaymentPage_bank-chip-btn PaymentPage_all PaymentPage_button" key={bank} onClick={() => onInitiatePayment(bank)}>{bank}</button>)}</div></div>}
                {method.id === "wallet" && <div className="PaymentPage_wallet-options-list PaymentPage_all PaymentPage_div">{["Amazon Pay", "PhonePe", "Paytm"].map((wallet) => <div className="PaymentPage_wallet-row-item PaymentPage_all PaymentPage_div" key={wallet}><span className="PaymentPage_all PaymentPage_span">{wallet}</span><button type="button" className="PaymentPage_link-btn PaymentPage_all PaymentPage_button" onClick={() => onInitiatePayment(wallet)}>Use</button></div>)}</div>}
                {method.id === "emi" && <div className="PaymentPage_emi-container-body PaymentPage_all PaymentPage_div"><div className="PaymentPage_bank-accordion-card PaymentPage_open PaymentPage_all PaymentPage_div"><div className="PaymentPage_bank-card-header PaymentPage_all PaymentPage_div"><span className="PaymentPage_bank-name-label PaymentPage_all PaymentPage_span">SBI Bank</span><span className="PaymentPage_green-nocost-badge PaymentPage_all PaymentPage_span">No cost EMI</span></div><div className="PaymentPage_emi-cards-grid-2col PaymentPage_all PaymentPage_div">{[{ id: "sbi-3m", amount: "₹2,508", tenure: "3mo" }, { id: "sbi-6m", amount: "₹1,295", tenure: "6mo" }].map((plan) => <button type="button" className={`PaymentPage_emi-plan-pill-card${selectedEmiPlan?.id === plan.id ? " PaymentPage_active-plan" : ""} PaymentPage_all PaymentPage_button`} key={plan.id} onClick={() => setSelectedEmiPlan({ ...plan, bankName: "SBI Bank" })}><span className="PaymentPage_emi-price-text PaymentPage_all PaymentPage_span">{plan.amount}</span><span className="PaymentPage_emi-meta-tags PaymentPage_all PaymentPage_span"><span className="PaymentPage_tenure-str PaymentPage_all PaymentPage_span">{plan.tenure}</span><span className="PaymentPage_free-green PaymentPage_all PaymentPage_span">Free</span></span></button>)}</div></div><button type="button" className="PaymentPage_expand-pay-btn PaymentPage_emi-submit-btn PaymentPage_all PaymentPage_button" onClick={() => onInitiatePayment(`EMI (${selectedEmiPlan?.bankName || "SBI Bank"})`)}>Continue with EMI</button></div>}
              </div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
