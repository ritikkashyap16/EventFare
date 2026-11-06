import { useState } from "react";
import {
  QrCode,
  CreditCard,
  Landmark,
  Wallet,
  Clock,
  IndianRupee,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const fmt = (n) => Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export const getEmiAmount = (total, plan) => {
  if (!plan) return total;
  if (plan.noCost || !plan.rate) return Math.ceil(total / plan.months);
  const r = plan.rate / 1200;
  const growth = Math.pow(1 + r, plan.months);
  return Math.ceil((total * r * growth) / (growth - 1));
};

const methods = [
  { id: "upi", title: "UPI", description: "GPay, PhonePe, Paytm & more", icon: QrCode },
  { id: "card", title: "Debit / Credit Card", description: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "netbanking", title: "Net Banking", description: "All major banks", icon: Landmark },
  { id: "wallet", title: "Wallets", description: "Apple Pay, Google Pay, PayPal", icon: Wallet },
  { id: "emi", title: "EMI", description: "No-cost EMI on select cards", icon: CreditCard },
  { id: "paylater", title: "Pay Later", description: "Simpl, LazyPay, BNPL", icon: Clock },
];

const emiBanks = [
  { id: "sbi", name: "SBI Bank", short: "SBI", color: "#1E88E5", noCost: [3, 6] },
  { id: "hdfc", name: "HDFC Bank", short: "HDFC", color: "#E31837", noCost: [3] },
  { id: "icici", name: "ICICI Bank", short: "ICICI", color: "#F58220", noCost: [3, 6] },
  { id: "axis", name: "AXIS Bank", short: "AXIS", color: "#97144D", noCost: [] },
  { id: "bob", name: "Bank of Baroda", short: "BoB", color: "#F26522", noCost: [3] },
  { id: "canara", name: "Canara Bank", short: "CB", color: "#0072BC", noCost: [] },
  { id: "union", name: "Union Bank", short: "UB", color: "#D32F2F", noCost: [] },
];

const getPlans = (bank) =>
  [3, 6, 9, 12].map((months) => {
    const noCost = bank.noCost.includes(months);
    return {
      id: `${bank.id}-${months}`,
      bankName: bank.name,
      months,
      noCost,
      rate: noCost ? 0 : 14,
    };
  });

const netBankingBanks = ["SBI Bank", "HDFC Bank", "ICICI Bank", "Axis Bank"];
const wallets = ["Apple Pay", "Google Pay", "PayPal"];
const payLaterProviders = ["Simpl", "LazyPay", "BNPL"];

function OptionGrid({ items, value, onChange }) {
  return (
    <div className="PaymentPage_option-grid">
      {items.map((item) => (
        <button
          type="button"
          key={item}
          className={`PaymentPage_option-card${value === item ? " PaymentPage_selected" : ""}`}
          onClick={() => onChange(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default function PaymentMethods({
  total,
  redeemedCoins,
  onToggleRedeem,
  selectedMethod,
  setSelectedMethod,
  selectedEmiPlan,
  setSelectedEmiPlan,
  onInitiatePayment,
}) {
  const [upiValue, setUpiValue] = useState("");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [bankSearch, setBankSearch] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [selectedWallet, setSelectedWallet] = useState("");
  const [selectedPayLater, setSelectedPayLater] = useState("");
  const [openBank, setOpenBank] = useState("sbi");

  const toggleBank = (bank) => {
    if (openBank === bank.id) {
      setOpenBank(null);
      return;
    }
    setOpenBank(bank.id);
    setSelectedEmiPlan(getPlans(bank)[0]);
  };

  const renderBody = (id) => {
    switch (id) {
      case "upi":
        return (
          <div className="PaymentPage_form-stack">
            <input
              className="PaymentPage_input-field"
              value={upiValue}
              onChange={(e) => setUpiValue(e.target.value)}
              placeholder="Enter UPI ID (e.g. name@upi)"
            />
            <button
              type="button"
              className="PaymentPage_primary-btn"
              disabled={!upiValue.includes("@")}
              onClick={() => onInitiatePayment("UPI")}
            >
              Verify & Pay
            </button>
          </div>
        );

      case "card":
        return (
          <div className="PaymentPage_form-stack">
            <input
              className="PaymentPage_input-field"
              placeholder="Card number"
              inputMode="numeric"
              maxLength={19}
              value={card.number}
              onChange={(e) => setCard({ ...card, number: e.target.value })}
            />
            <input
              className="PaymentPage_input-field"
              placeholder="Name on card"
              value={card.name}
              onChange={(e) => setCard({ ...card, name: e.target.value })}
            />
            <div className="PaymentPage_two-col">
              <input
                className="PaymentPage_input-field"
                placeholder="MM / YY"
                maxLength={7}
                value={card.expiry}
                onChange={(e) => setCard({ ...card, expiry: e.target.value })}
              />
              <input
                className="PaymentPage_input-field"
                placeholder="CVV"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={card.cvv}
                onChange={(e) => setCard({ ...card, cvv: e.target.value })}
              />
            </div>
            <button type="button" className="PaymentPage_primary-btn" onClick={() => onInitiatePayment("Card")}>
              Pay securely
            </button>
          </div>
        );

      case "netbanking":
        return (
          <div className="PaymentPage_form-stack">
            <input
              className="PaymentPage_input-field"
              placeholder="Search your bank"
              value={bankSearch}
              onChange={(e) => setBankSearch(e.target.value)}
            />
            <OptionGrid
              items={netBankingBanks.filter((b) => b.toLowerCase().includes(bankSearch.toLowerCase()))}
              value={selectedBank}
              onChange={setSelectedBank}
            />
            <button
              type="button"
              className="PaymentPage_primary-btn"
              disabled={!selectedBank}
              onClick={() => onInitiatePayment(selectedBank)}
            >
              Continue
            </button>
          </div>
        );

      case "wallet":
        return (
          <div className="PaymentPage_form-stack">
            <OptionGrid items={wallets} value={selectedWallet} onChange={setSelectedWallet} />
            <button
              type="button"
              className="PaymentPage_primary-btn"
              disabled={!selectedWallet}
              onClick={() => onInitiatePayment(selectedWallet)}
            >
              Continue
            </button>
          </div>
        );

      case "paylater":
        return (
          <div className="PaymentPage_form-stack">
            <OptionGrid items={payLaterProviders} value={selectedPayLater} onChange={setSelectedPayLater} />
            <button
              type="button"
              className="PaymentPage_primary-btn"
              disabled={!selectedPayLater}
              onClick={() => onInitiatePayment(selectedPayLater)}
            >
              Continue
            </button>
          </div>
        );

      case "emi":
        return (
          <div className="PaymentPage_form-stack">
            <div className="PaymentPage_emi-banks">
              {emiBanks.map((bank) => {
                const isOpen = openBank === bank.id;
                return (
                  <div key={bank.id} className={`PaymentPage_bank-card${isOpen ? " PaymentPage_bank-card-open" : ""}`}>
                    <button type="button" className="PaymentPage_bank-head" onClick={() => toggleBank(bank)}>
                      <span className="PaymentPage_bank-logo" style={{ color: bank.color }}>
                        {bank.short}
                      </span>
                      <span className="PaymentPage_bank-name">{bank.name}</span>
                      {bank.noCost.length > 0 && (
                        <span className="PaymentPage_nocost-pill">
                          No-cost {bank.noCost.map((m) => `${m}mo`).join(" & ")}
                        </span>
                      )}
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>

                    {isOpen && (
                      <div className="PaymentPage_plan-grid">
                        {getPlans(bank).map((plan) => (
                          <button
                            type="button"
                            key={plan.id}
                            className={`PaymentPage_plan-tile${selectedEmiPlan?.id === plan.id ? " PaymentPage_plan-active" : ""}`}
                            onClick={() => setSelectedEmiPlan(plan)}
                          >
                            <span className="PaymentPage_plan-amount">₹{fmt(getEmiAmount(total, plan))}</span>
                            <span className="PaymentPage_plan-meta">
                              <span>{plan.months}mo</span>
                              <span className={plan.noCost ? "PaymentPage_plan-free" : "PaymentPage_plan-rate"}>
                                {plan.noCost ? "Free" : `${plan.rate}%`}
                              </span>
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="PaymentPage_primary-btn"
              onClick={() => onInitiatePayment(`EMI (${selectedEmiPlan?.bankName || "SBI Bank"})`)}
            >
              Continue with EMI
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="PaymentPage_methods-section">
      <div className="PaymentPage_fare-coins">
        <span className="PaymentPage_coin-icon">
          <IndianRupee size={16} />
        </span>
        <div className="PaymentPage_coin-info">
          <div>
            <strong>199 EF Coins</strong>
            <span className="PaymentPage_value-pill">₹199 value</span>
          </div>
          <p>Earned from past bookings on eventsfare</p>
        </div>
        <button type="button" onClick={onToggleRedeem}>
          {redeemedCoins ? "Redeemed" : "Redeem"}
        </button>
      </div>

      <div className="PaymentPage_payment-methods">
        {methods.map((method) => {
          const Icon = method.icon;
          const isOpen = selectedMethod === method.id;

          return (
            <div className="PaymentPage_method" key={method.id}>
              <button
                type="button"
                className={`PaymentPage_method-row${isOpen ? " PaymentPage_method-row-active" : ""}`}
                onClick={() => setSelectedMethod((prev) => (prev === method.id ? null : method.id))}
              >
                <span className="PaymentPage_method-icon">
                  <Icon size={26} strokeWidth={1.6} />
                </span>
                <span className="PaymentPage_method-copy">
                  <strong>{method.title}</strong>
                  <small>{method.description}</small>
                </span>
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {isOpen && <div className="PaymentPage_method-body">{renderBody(method.id)}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}