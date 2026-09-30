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
    <div className="PaymentPage_methods-section">
      <div className="PaymentPage_fare-coins">
        <div>
          <h3>Fare Coins <span>199 available</span></h3>
          <p>Redeem coins to save on this booking</p>
        </div>
        <button type="button" onClick={onToggleRedeem}>{redeemedCoins ? "Redeemed" : "Redeem 199"}</button>
      </div>
      <div className="PaymentPage_payment-methods">
        {methods.map((method) => {
          const isExpanded = selectedMethod === method.id;
          return (
            <div className={`PaymentPage_method${isExpanded ? " PaymentPage_expanded" : ""}`} key={method.id}>
              <button type="button" className="PaymentPage_method-row" onClick={() => setSelectedMethod(method.id)}>
                <span className="PaymentPage_method-icon">{method.id === "upi" ? "U" : method.id === "card" ? "C" : method.id === "emi" ? "E" : "N"}</span>
                <span className="PaymentPage_method-copy"><h3>{method.title}</h3><p>{method.description}</p></span>
                <span className="PaymentPage_method-chevron">{isExpanded ? "⌃" : "⌄"}</span>
              </button>
              {isExpanded && <div className="PaymentPage_method-expand-body">
                {method.id === "upi" && <div className="PaymentPage_upi-input-box"><input value={upiValue} onChange={(event) => setUpiValue(event.target.value)} placeholder="Enter UPI ID" /><button type="button" onClick={() => onInitiatePayment("UPI")}>Verify & Pay</button></div>}
                {method.id === "card" && <div className="PaymentPage_card-form-grid"><input placeholder="Card number" inputMode="numeric" /><div className="PaymentPage_two-col"><input placeholder="MM / YY" /><input placeholder="CVV" /></div><button type="button" className="PaymentPage_expand-pay-btn" onClick={() => onInitiatePayment("Card")}>Pay securely</button></div>}
                {method.id === "netbanking" && <div><input className="PaymentPage_bank-search-bar" placeholder="Search your bank" /><div className="PaymentPage_popular-banks-flex">{banks.map((bank) => <button type="button" className="PaymentPage_bank-chip-btn" key={bank} onClick={() => onInitiatePayment(bank)}>{bank}</button>)}</div></div>}
                {method.id === "wallet" && <div className="PaymentPage_wallet-options-list">{["Amazon Pay", "PhonePe", "Paytm"].map((wallet) => <div className="PaymentPage_wallet-row-item" key={wallet}><span>{wallet}</span><button type="button" className="PaymentPage_link-btn" onClick={() => onInitiatePayment(wallet)}>Use</button></div>)}</div>}
                {method.id === "emi" && <div className="PaymentPage_emi-container-body"><div className="PaymentPage_bank-accordion-card PaymentPage_open"><div className="PaymentPage_bank-card-header"><span className="PaymentPage_bank-name-label">SBI Bank</span><span className="PaymentPage_green-nocost-badge">No cost EMI</span></div><div className="PaymentPage_emi-cards-grid-2col">{[{ id: "sbi-3m", amount: "₹2,508", tenure: "3mo" }, { id: "sbi-6m", amount: "₹1,295", tenure: "6mo" }].map((plan) => <button type="button" className={`PaymentPage_emi-plan-pill-card${selectedEmiPlan?.id === plan.id ? " PaymentPage_active-plan" : ""}`} key={plan.id} onClick={() => setSelectedEmiPlan({ ...plan, bankName: "SBI Bank" })}><span className="PaymentPage_emi-price-text">{plan.amount}</span><span className="PaymentPage_emi-meta-tags"><span className="PaymentPage_tenure-str">{plan.tenure}</span><span className="PaymentPage_free-green">Free</span></span></button>)}</div></div><button type="button" className="PaymentPage_expand-pay-btn PaymentPage_emi-submit-btn" onClick={() => onInitiatePayment(`EMI (${selectedEmiPlan?.bankName || "SBI Bank"})`)}>Continue with EMI</button></div>}
              </div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
