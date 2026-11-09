import { useState } from "react";
import { ChevronDown, ChevronUp, IndianRupee } from "lucide-react";

const fmt = (n) => Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export const getEmiAmount = (total, plan) => {
  if (!plan) return total;
  if (plan.noCost || !plan.rate) return Math.ceil(total / plan.months);
  const r = plan.rate / 1200;
  const growth = Math.pow(1 + r, plan.months);
  return Math.ceil((total * r * growth) / (growth - 1));
};

// 1. UPI Icon (dual doors/split cards matching screenshot)
const UpiIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fcee54" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="7.5" height="16" rx="2" />
    <rect x="13.5" y="4" width="7.5" height="16" rx="2" />
    <circle cx="7" cy="12" r="0.8" fill="#fcee54" />
    <circle cx="17" cy="12" r="0.8" fill="#fcee54" />
  </svg>
);

// 2. Card Icon (debit/credit card matching screenshot)
const CardIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fcee54" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2.5" />
    <line x1="2" y1="10" x2="22" y2="10" strokeWidth="2" />
  </svg>
);

// 3. Bank Icon (columns building matching screenshot)
const BankIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fcee54" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 3 2 9 22 9 12 3" />
    <line x1="5" y1="9" x2="5" y2="18" strokeWidth="2" />
    <line x1="10" y1="9" x2="10" y2="18" strokeWidth="2" />
    <line x1="15" y1="9" x2="15" y2="18" strokeWidth="2" />
    <line x1="19" y1="9" x2="19" y2="18" strokeWidth="2" />
    <line x1="2" y1="18" x2="22" y2="18" strokeWidth="2" />
    <line x1="3" y1="21" x2="21" y2="21" strokeWidth="2" />
  </svg>
);

// 4. Wallet Icon (matching screenshot)
const WalletIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fcee54" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2" />
    <rect x="14" y="9" width="8" height="6" rx="1.5" />
    <circle cx="17.5" cy="12" r="0.8" fill="#fcee54" />
  </svg>
);

// 5. EMI Icon (calendar calculator grid matching screenshot)
const EmiIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fcee54" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <circle cx="7" cy="13" r="0.8" fill="#fcee54" />
    <circle cx="12" cy="13" r="0.8" fill="#fcee54" />
    <circle cx="17" cy="13" r="0.8" fill="#fcee54" />
    <circle cx="7" cy="16.5" r="0.8" fill="#fcee54" />
    <circle cx="12" cy="16.5" r="0.8" fill="#fcee54" />
    <circle cx="17" cy="16.5" r="0.8" fill="#fcee54" />
  </svg>
);

// 6. Clock Icon (matching screenshot)
const ClockIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fcee54" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15.5 14" />
  </svg>
);

const methods = [
  { id: "upi", title: "UPI", description: "GPay, PhonePe, Paytm & more", icon: UpiIcon },
  { id: "card", title: "Debit / Credit Card", description: "Visa, Mastercard, RuPay", icon: CardIcon },
  { id: "netbanking", title: "Net Banking", description: "All major banks", icon: BankIcon },
  { id: "wallet", title: "Wallets", description: "Apple Pay, Google Pay, PayPal", icon: WalletIcon },
  { id: "emi", title: "EMI", description: "No-cost EMI on select cards", icon: EmiIcon },
  { id: "paylater", title: "Pay Later", description: "Simpl, LazyPay, BNPL", icon: ClockIcon },
];

const emiBanks = [
  { id: "sbi", name: "SBI Bank", short: "SBI", color: "#1E88E5", noCost: [3, 6] },
  { id: "hdfc", name: "HDFC Bank", short: "HDFC", color: "#E31837", noCost: [3] },
  { id: "icici", name: "ICICI Bank", short: "ICICI", color: "#F58220", noCost: [3, 6] },
  { id: "axis", name: "AXIS Bank", short: "AXIS", color: "#97144D", noCost: [] },
  { id: "bob", name: "Bank of Baroda", short: "BoB", color: "#F26522", noCost: [3] },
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

const netBankingBanks = ["SBI Bank", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Mahindra Bank", "Punjab National Bank"];
const walletsList = ["Apple Pay", "Google Pay", "PayPal", "Paytm Wallet", "PhonePe Wallet", "Amazon Pay"];
const payLaterProviders = ["Simpl", "LazyPay", "BNPL", "ZestMoney"];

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
          <div className="pt-3 pb-4 px-5 flex flex-col gap-3 bg-[#0d0d12]/60">
            <input
              className="h-11 w-full rounded-xl border border-[#2b2b36] bg-[#16161f] px-4 text-sm text-white placeholder:text-[#7e7e8c] outline-none focus:border-[#fcee54]/70 transition"
              value={upiValue}
              onChange={(e) => setUpiValue(e.target.value)}
              placeholder="Enter UPI ID (e.g. yourname@okhdfcbank)"
            />
            <div className="flex gap-2">
              <button
                type="button"
                className="h-11 px-6 rounded-xl bg-[#e2ad38] hover:bg-[#f0be3d] text-black font-bold text-xs transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                disabled={!upiValue.includes("@")}
                onClick={() => onInitiatePayment("UPI")}
              >
                Verify &amp; Pay
              </button>
            </div>
          </div>
        );

      case "card":
        return (
          <div className="pt-3 pb-5 px-5 flex flex-col gap-3 bg-[#0d0d12]/60">
            <input
              className="h-11 w-full rounded-xl border border-[#2b2b36] bg-[#16161f] px-4 text-sm text-white placeholder:text-[#7e7e8c] outline-none focus:border-[#fcee54]/70 transition"
              placeholder="Card number"
              inputMode="numeric"
              maxLength={19}
              value={card.number}
              onChange={(e) => setCard({ ...card, number: e.target.value })}
            />
            <input
              className="h-11 w-full rounded-xl border border-[#2b2b36] bg-[#16161f] px-4 text-sm text-white placeholder:text-[#7e7e8c] outline-none focus:border-[#fcee54]/70 transition"
              placeholder="Name on card"
              value={card.name}
              onChange={(e) => setCard({ ...card, name: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                className="h-11 w-full rounded-xl border border-[#2b2b36] bg-[#16161f] px-4 text-sm text-white placeholder:text-[#7e7e8c] outline-none focus:border-[#fcee54]/70 transition"
                placeholder="MM / YY"
                maxLength={7}
                value={card.expiry}
                onChange={(e) => setCard({ ...card, expiry: e.target.value })}
              />
              <input
                className="h-11 w-full rounded-xl border border-[#2b2b36] bg-[#16161f] px-4 text-sm text-white placeholder:text-[#7e7e8c] outline-none focus:border-[#fcee54]/70 transition"
                placeholder="CVV"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={card.cvv}
                onChange={(e) => setCard({ ...card, cvv: e.target.value })}
              />
            </div>
            <button
              type="button"
              className="h-11 mt-1 rounded-xl bg-[#e2ad38] hover:bg-[#f0be3d] text-black font-bold text-xs transition cursor-pointer"
              onClick={() => onInitiatePayment("Card")}
            >
              Pay securely
            </button>
          </div>
        );

      case "netbanking":
        return (
          <div className="pt-3 pb-5 px-5 flex flex-col gap-3 bg-[#0d0d12]/60">
            <input
              className="h-11 w-full rounded-xl border border-[#2b2b36] bg-[#16161f] px-4 text-sm text-white placeholder:text-[#7e7e8c] outline-none focus:border-[#fcee54]/70 transition"
              placeholder="Search your bank"
              value={bankSearch}
              onChange={(e) => setBankSearch(e.target.value)}
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {netBankingBanks
                .filter((b) => b.toLowerCase().includes(bankSearch.toLowerCase()))
                .map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setSelectedBank(b)}
                    className={`h-10 rounded-lg border text-xs font-medium px-3 text-left truncate transition cursor-pointer ${
                      selectedBank === b
                        ? "border-[#fcee54] bg-[#fcee54]/10 text-[#fcee54]"
                        : "border-[#2b2b36] bg-[#16161f] text-zinc-300 hover:border-zinc-500"
                    }`}
                  >
                    {b}
                  </button>
                ))}
            </div>
            <button
              type="button"
              disabled={!selectedBank}
              className="h-11 mt-1 rounded-xl bg-[#e2ad38] hover:bg-[#f0be3d] text-black font-bold text-xs transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={() => onInitiatePayment(selectedBank)}
            >
              Continue with {selectedBank || "Bank"}
            </button>
          </div>
        );

      case "wallet":
        return (
          <div className="pt-3 pb-5 px-5 flex flex-col gap-3 bg-[#0d0d12]/60">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {walletsList.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setSelectedWallet(w)}
                  className={`h-10 rounded-lg border text-xs font-medium px-3 text-left truncate transition cursor-pointer ${
                    selectedWallet === w
                      ? "border-[#fcee54] bg-[#fcee54]/10 text-[#fcee54]"
                      : "border-[#2b2b36] bg-[#16161f] text-zinc-300 hover:border-zinc-500"
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={!selectedWallet}
              className="h-11 mt-1 rounded-xl bg-[#e2ad38] hover:bg-[#f0be3d] text-black font-bold text-xs transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={() => onInitiatePayment(selectedWallet)}
            >
              Continue with {selectedWallet || "Wallet"}
            </button>
          </div>
        );

      case "emi":
        return (
          <div className="pt-3 pb-5 px-5 flex flex-col gap-3 bg-[#0d0d12]/60">
            <div className="flex flex-col gap-2">
              {emiBanks.map((bank) => {
                const isOpen = openBank === bank.id;
                return (
                  <div key={bank.id} className="rounded-xl border border-[#2b2b36] bg-[#14141c] overflow-hidden">
                    <button
                      type="button"
                      className="w-full h-11 px-4 flex items-center justify-between text-left text-xs font-semibold cursor-pointer"
                      onClick={() => toggleBank(bank)}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded flex items-center justify-center font-bold text-[10px]" style={{ color: bank.color }}>
                          {bank.short}
                        </span>
                        <span className="text-white">{bank.name}</span>
                        {bank.noCost.length > 0 && (
                          <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded-full ml-1">
                            No-cost {bank.noCost.map((m) => `${m}mo`).join(" & ")}
                          </span>
                        )}
                      </div>
                      {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>

                    {isOpen && (
                      <div className="p-3 pt-0 grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {getPlans(bank).map((plan) => (
                          <button
                            type="button"
                            key={plan.id}
                            className={`p-2.5 rounded-lg border text-left flex flex-col gap-1 transition cursor-pointer ${
                              selectedEmiPlan?.id === plan.id
                                ? "border-[#fcee54] bg-[#fcee54]/10 text-white"
                                : "border-[#2b2b36] bg-[#16161f] text-zinc-300 hover:border-zinc-500"
                            }`}
                            onClick={() => setSelectedEmiPlan(plan)}
                          >
                            <span className="font-bold text-xs text-[#fcee54]">₹{fmt(getEmiAmount(total, plan))}</span>
                            <span className="text-[10px] text-zinc-400 flex items-center justify-between">
                              <span>{plan.months}mo</span>
                              <span className={plan.noCost ? "text-emerald-400 font-semibold" : "text-zinc-500"}>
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
              className="h-11 mt-1 rounded-xl bg-[#e2ad38] hover:bg-[#f0be3d] text-black font-bold text-xs transition cursor-pointer"
              onClick={() => onInitiatePayment(`EMI (${selectedEmiPlan?.bankName || "SBI Bank"})`)}
            >
              Continue with EMI
            </button>
          </div>
        );

      case "paylater":
        return (
          <div className="pt-3 pb-5 px-5 flex flex-col gap-3 bg-[#0d0d12]/60">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {payLaterProviders.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setSelectedPayLater(p)}
                  className={`h-10 rounded-lg border text-xs font-medium px-3 text-left truncate transition cursor-pointer ${
                    selectedPayLater === p
                      ? "border-[#fcee54] bg-[#fcee54]/10 text-[#fcee54]"
                      : "border-[#2b2b36] bg-[#16161f] text-zinc-300 hover:border-zinc-500"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={!selectedPayLater}
              className="h-11 mt-1 rounded-xl bg-[#e2ad38] hover:bg-[#f0be3d] text-black font-bold text-xs transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={() => onInitiatePayment(selectedPayLater)}
            >
              Continue with {selectedPayLater || "Pay Later"}
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full flex flex-col gap-3.5">
      {/* EF Coins Banner Box */}
      <div className="w-full rounded-2xl bg-[#121217] border border-[#23232b] p-4 sm:p-5 flex items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-9 h-9 shrink-0 rounded-full border-[1.5px] border-[#fcee54] flex items-center justify-center text-[#fcee54]">
            <IndianRupee size={17} strokeWidth={2.4} />
          </div>
          <div className="min-w-0 flex flex-col">
            <div className="flex items-center flex-wrap gap-2">
              <strong className="text-white text-sm sm:text-[15px] font-bold tracking-tight">
                199 EF Coins
              </strong>
              <span className="text-[11px] font-semibold text-[#fcee54] border border-[#443818] bg-[#1a1710] px-2.5 py-0.5 rounded-full">
                ₹199 value
              </span>
            </div>
            <p className="text-xs text-[#8c8c9a] mt-0.5 truncate">
              Earned from past bookings on eventsfare
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleRedeem}
          className={`shrink-0 font-bold text-xs sm:text-[13px] px-5 sm:px-6 py-2.5 rounded-xl transition cursor-pointer shadow ${
            redeemedCoins
              ? "bg-[#282834] text-white hover:bg-[#323242]"
              : "bg-[#e2ad38] hover:bg-[#f0be3d] text-black active:scale-[0.98]"
          }`}
        >
          {redeemedCoins ? "Redeemed" : "Redeem"}
        </button>
      </div>

      {/* Payment Methods Accordion List */}
      <div className="w-full rounded-2xl bg-[#121217] border border-[#23232b] overflow-hidden divide-y divide-[#1e1e26] shadow-lg">
        {methods.map((method) => {
          const Icon = method.icon;
          const isOpen = selectedMethod === method.id;

          return (
            <div key={method.id} className="w-full transition">
              <button
                type="button"
                className="w-full py-4 sm:py-4.5 px-5 flex items-center justify-between gap-4 text-left cursor-pointer transition hover:bg-white/[0.02]"
                onClick={() => setSelectedMethod((prev) => (prev === method.id ? null : method.id))}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-7 shrink-0 flex items-center justify-center text-[#fcee54]">
                    <Icon />
                  </div>
                  <div className="min-w-0 flex flex-col">
                    <span className="text-white text-sm sm:text-[15px] font-bold tracking-tight">
                      {method.title}
                    </span>
                    <span className="text-xs text-[#8c8c9a] mt-0.5 truncate">
                      {method.description}
                    </span>
                  </div>
                </div>

                <div className="text-[#8c8c9a] shrink-0">
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>

              {isOpen && renderBody(method.id)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
