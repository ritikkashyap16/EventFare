import { useState } from "react";
import { ChevronDown, ChevronUp, IndianRupee } from "lucide-react";

const fmt = (n) => Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export const getEmiAmount = (total, plan) => {
  if (!plan) return total;
  if (plan.free || plan.noCost || !plan.rate) return Math.ceil(total / plan.months);
  const rateNum = Number.parseFloat(String(plan.rate).replace(/[^0-9.]/g, "")) || 14;
  const r = rateNum / 1200;
  const growth = Math.pow(1 + r, plan.months);
  return Math.ceil((total * r * growth) / (growth - 1));
};

// 1. UPI Icon (dual doors / split cards matching screenshot)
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

// -------------------------------------------------------------
// EXACT BANK LOGOS MATCHING SCREENSHOT (24px x 24px square badge)
// -------------------------------------------------------------

// 1. SBI Bank (Blue circle keyhole + bold "SBI")
const SbiBankLogo = () => (
  <div className="w-6 h-6 rounded-[5px] bg-white flex items-center justify-center shrink-0 shadow-sm overflow-hidden p-0.5">
    <div className="flex items-center gap-[1.5px]">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="#0080c8">
        <circle cx="12" cy="12" r="11" />
        <circle cx="12" cy="12" r="3.2" fill="white" />
        <rect x="10.8" y="12" width="2.4" height="10" fill="white" />
      </svg>
      <span className="font-black text-[8px] text-[#00396f] tracking-tighter leading-none">
        SBI
      </span>
    </div>
  </div>
);

// 2. HDFC Bank (Blue center square + red corner cross brackets)
const HdfcBankLogo = () => (
  <div className="w-6 h-6 rounded-[5px] bg-white flex items-center justify-center shrink-0 shadow-sm overflow-hidden p-0.5">
    <svg width="15" height="15" viewBox="0 0 32 32" fill="none">
      <rect x="3" y="3" width="9" height="4" fill="#ed1c24" />
      <rect x="3" y="3" width="4" height="9" fill="#ed1c24" />
      <rect x="20" y="3" width="9" height="4" fill="#ed1c24" />
      <rect x="25" y="3" width="4" height="9" fill="#ed1c24" />
      <rect x="3" y="25" width="9" height="4" fill="#ed1c24" />
      <rect x="3" y="20" width="4" height="9" fill="#ed1c24" />
      <rect x="20" y="25" width="9" height="4" fill="#ed1c24" />
      <rect x="25" y="20" width="4" height="9" fill="#ed1c24" />
      <rect x="9.5" y="9.5" width="13" height="13" fill="#004c8f" />
    </svg>
  </div>
);

// 3. ICICI Bank (Orange/maroon flame 'i' spiral mark)
const IciciBankLogo = () => (
  <div className="w-6 h-6 rounded-[5px] bg-white flex items-center justify-center shrink-0 shadow-sm overflow-hidden p-0.5">
    <svg width="15" height="15" viewBox="0 0 32 32" fill="none">
      <circle cx="21" cy="7" r="3.2" fill="#99262b" />
      <path
        d="M9 27C6 24 5.2 20 6.5 16C8 11.5 13 8 18.5 8C19.5 8 20.3 8.2 21 8.5C19 9.6 16.5 11.5 15.5 14C14 18 16.5 21 18.5 23.8C19.5 25.2 20.5 25.8 21.5 25.8C18.5 27.8 13.5 28.5 9 27Z"
        fill="#f37021"
      />
      <path
        d="M17 14C15.5 18 17.5 21.8 20.5 23.2C21.5 23.7 22 23.5 22.5 23C23.5 22 23.8 20 23.2 18C22.5 15.2 19.8 13.5 17 14Z"
        fill="#99262b"
      />
    </svg>
  </div>
);

// 4. AXIS Bank (Burgundy/maroon stylized 'A' chevron triangle)
const AxisBankLogo = () => (
  <div className="w-6 h-6 rounded-[5px] bg-white flex items-center justify-center shrink-0 shadow-sm overflow-hidden p-0.5">
    <svg width="15" height="15" viewBox="0 0 32 32" fill="none">
      <path d="M16 4L4 26H13.2L19 15L22.2 21H17.2L14.4 26H28L16 4Z" fill="#97144d" />
    </svg>
  </div>
);

// 5. Bank of Baroda (Vermillion-orange dual-B Baroda Sun logo)
const BobBankLogo = () => (
  <div className="w-6 h-6 rounded-[5px] bg-white flex items-center justify-center shrink-0 shadow-sm overflow-hidden p-0.5">
    <svg width="15" height="15" viewBox="0 0 32 32" fill="none">
      <path
        d="M6 7C6 5.8 6.9 5 8.1 5H18C21.3 5 24 7.7 24 11C24 13.2 22.8 15.1 21 16.1C23.3 17.2 25 19.5 25 22.2C25 25.7 22.1 28.5 18.5 28.5H8.1C6.9 28.5 6 27.6 6 26.5V7Z"
        fill="#f26522"
      />
      <path
        d="M10.5 8.8H17C18.6 8.8 20 10.1 20 11.8C20 13.5 18.6 14.8 17 14.8H10.5V8.8ZM10.5 17.5H17.5C19.4 17.5 21 19.1 21 21C21 22.9 19.4 24.5 17.5 24.5H10.5V17.5Z"
        fill="white"
      />
      <circle cx="15.5" cy="16.5" r="2.2" fill="#f26522" />
    </svg>
  </div>
);

// 6. Canara Bank (Blue & golden-yellow interlocking triangles)
const CanaraBankLogo = () => (
  <div className="w-6 h-6 rounded-[5px] bg-white flex items-center justify-center shrink-0 shadow-sm overflow-hidden p-0.5">
    <svg width="15" height="15" viewBox="0 0 32 32" fill="none">
      <polygon points="6,24 18,6 25,18" fill="#0084c7" />
      <polygon points="12,12 27,12 18,27" fill="#fbb900" opacity="0.95" />
    </svg>
  </div>
);

// 7. Union Bank (Red & blue interlocking U logos)
const UnionBankLogo = () => (
  <div className="w-6 h-6 rounded-[5px] bg-white flex items-center justify-center shrink-0 shadow-sm overflow-hidden p-0.5">
    <svg width="15" height="15" viewBox="0 0 32 32" fill="none">
      <path
        d="M6 7V17C6 20.8 9.1 24 13 24H15V19.5H13C11.6 19.5 10.5 18.4 10.5 17V7H6Z"
        fill="#d32f2f"
      />
      <path
        d="M26 7V17C26 20.8 22.9 24 19 24H17V19.5H19C20.4 19.5 21.5 18.4 21.5 17V7H26Z"
        fill="#1565c0"
      />
      <rect x="13" y="10" width="6" height="4.5" fill="#d32f2f" />
    </svg>
  </div>
);

// 7 EMI BANKS MATCHING SCREENSHOT EXACTLY
const emiBanks = [
  {
    id: "sbi",
    name: "SBI Bank",
    logo: SbiBankLogo,
    tag: "No-cost 3mo & 6mo",
  },
  {
    id: "hdfc",
    name: "HDFC Bank",
    logo: HdfcBankLogo,
    tag: "No-cost 3mo",
  },
  {
    id: "icici",
    name: "ICICI Bank",
    logo: IciciBankLogo,
    tag: "No-cost 3mo & 6mo",
  },
  {
    id: "axis",
    name: "AXIS Bank",
    logo: AxisBankLogo,
    tag: null,
  },
  {
    id: "bob",
    name: "Bank of Baroda",
    logo: BobBankLogo,
    tag: "No-cost 3mo",
  },
  {
    id: "canara",
    name: "Canara Bank",
    logo: CanaraBankLogo,
    tag: null,
  },
  {
    id: "union",
    name: "Union Bank",
    logo: UnionBankLogo,
    tag: null,
  },
];

// Plans matching exact numbers from mockup
const getBankPlans = (bank, totalAmount) => {
  const t = totalAmount || 7524;
  if (bank.id === "sbi") {
    // Exact cards seen in screenshot:
    // Left column: 2,508 (3mo Free), 2,508 (6mo Free), 508 (9mo 14%)
    // Right column: 2,508 (6mo Free), 508 (9mo 14%)
    return [
      { id: "sbi-3", months: 3, amount: 2508, free: true, rate: null },
      { id: "sbi-6a", months: 6, amount: 2508, free: true, rate: null },
      { id: "sbi-6b", months: 6, amount: 2508, free: true, rate: null },
      { id: "sbi-9a", months: 9, amount: 508, free: false, rate: "14%" },
      { id: "sbi-9b", months: 9, amount: 508, free: false, rate: "14%" },
    ];
  }

  if (bank.tag?.includes("3mo & 6mo")) {
    return [
      { id: `${bank.id}-3`, months: 3, amount: Math.ceil(t / 3), free: true, rate: null },
      { id: `${bank.id}-6`, months: 6, amount: Math.ceil(t / 6), free: true, rate: null },
      { id: `${bank.id}-9`, months: 9, amount: Math.ceil((t * 1.14) / 9), free: false, rate: "14%" },
      { id: `${bank.id}-12`, months: 12, amount: Math.ceil((t * 1.15) / 12), free: false, rate: "15%" },
    ];
  }

  if (bank.tag?.includes("3mo")) {
    return [
      { id: `${bank.id}-3`, months: 3, amount: Math.ceil(t / 3), free: true, rate: null },
      { id: `${bank.id}-6`, months: 6, amount: Math.ceil((t * 1.13) / 6), free: false, rate: "13%" },
      { id: `${bank.id}-9`, months: 9, amount: Math.ceil((t * 1.14) / 9), free: false, rate: "14%" },
    ];
  }

  return [
    { id: `${bank.id}-3`, months: 3, amount: Math.ceil((t * 1.12) / 3), free: false, rate: "12%" },
    { id: `${bank.id}-6`, months: 6, amount: Math.ceil((t * 1.13) / 6), free: false, rate: "13%" },
    { id: `${bank.id}-9`, months: 9, amount: Math.ceil((t * 1.14) / 9), free: false, rate: "14%" },
  ];
};

const methods = [
  { id: "upi", title: "UPI", description: "GPay, PhonePe, Paytm & more", icon: UpiIcon },
  { id: "card", title: "Debit / Credit Card", description: "Visa, Mastercard, RuPay", icon: CardIcon },
  { id: "netbanking", title: "Net Banking", description: "All major banks", icon: BankIcon },
  { id: "wallet", title: "Wallets", description: "Apple Pay, Google Pay, PayPal", icon: WalletIcon },
  { id: "emi", title: "EMI", description: "No-cost EMI on select cards", icon: EmiIcon },
  { id: "paylater", title: "Pay Later", description: "Simpl, LazyPay, BNPL", icon: ClockIcon },
];

const netBankingBanks = ["SBI Bank", "HDFC Bank", "ICICI Bank", "Axis Bank", "Bank of Baroda", "Canara Bank", "Union Bank"];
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
    const plans = getBankPlans(bank, total);
    setSelectedEmiPlan({ ...plans[0], bankName: bank.name });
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
          <div className="pt-2 pb-4 px-4 flex flex-col gap-2.5 bg-[#0a0a0f]">
            <div className="flex flex-col gap-2">
              {emiBanks.map((bank) => {
                const isOpen = openBank === bank.id;
                const BankLogo = bank.logo;
                const plans = getBankPlans(bank, total);

                return (
                  <div
                    key={bank.id}
                    className="rounded-xl border border-[#23232b] bg-[#121217] overflow-hidden transition"
                  >
                    {/* Bank Accordion Header */}
                    <button
                      type="button"
                      className="w-full py-2.5 px-3.5 flex items-center justify-between text-left cursor-pointer hover:bg-white/[0.02]"
                      onClick={() => toggleBank(bank)}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <BankLogo />
                        <span className="text-white text-xs font-semibold tracking-tight truncate">
                          {bank.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        {bank.tag && (
                          <span className="text-[11px] font-medium text-[#fcee54] border border-[#fcee54]/70 bg-[#fcee54]/5 px-2.5 py-0.5 rounded-full">
                            {bank.tag}
                          </span>
                        )}
                        <div className="text-zinc-400">
                          {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                        </div>
                      </div>
                    </button>

                    {/* Bank Expanded EMI Plans */}
                    {isOpen && (
                      <div className="p-3.5 pt-1">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[190px] overflow-y-auto pr-1">
                          {plans.map((plan) => {
                            const isSelected =
                              selectedEmiPlan?.id === plan.id ||
                              (!selectedEmiPlan && plan.id === "sbi-3");

                            return (
                              <button
                                type="button"
                                key={plan.id}
                                className={`px-4 py-3 rounded-xl border text-left flex items-center justify-between transition cursor-pointer ${
                                  isSelected
                                    ? "border-[#fcee54] bg-[#fcee54]/5 shadow-[0_0_12px_rgba(252,238,84,0.08)]"
                                    : "border-[#23232b] bg-[#121217] hover:border-zinc-500"
                                }`}
                                onClick={() => setSelectedEmiPlan({ ...plan, bankName: bank.name })}
                              >
                                <span
                                  className={`text-sm font-bold ${
                                    isSelected ? "text-[#fcee54]" : "text-white"
                                  }`}
                                >
                                  ₹{fmt(plan.amount)}
                                </span>
                                <div className="flex items-center gap-2 text-xs">
                                  <span className="text-zinc-400 font-medium">
                                    {plan.months}mo
                                  </span>
                                  <span
                                    className={`font-semibold ${
                                      plan.free ? "text-[#fcee54]" : "text-zinc-400"
                                    }`}
                                  >
                                    {plan.free ? "Free" : plan.rate}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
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
              Continue with EMI ({selectedEmiPlan?.bankName || "SBI Bank"})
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

      {/* Payment Methods List */}
      <div className="w-full flex flex-col gap-3">
        {methods.map((method) => {
          const Icon = method.icon;
          const isOpen = selectedMethod === method.id;
          const isEmiHighlighted = method.id === "emi" && isOpen;

          return (
            <div
              key={method.id}
              className={`w-full transition rounded-2xl overflow-hidden ${
                isEmiHighlighted
                  ? "border border-[#fcee54] bg-[#0c0c11] shadow-[0_0_18px_rgba(252,238,84,0.06)]"
                  : "border border-[#23232b] bg-[#121217]"
              }`}
            >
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
