import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  HelpCircle,
  Ticket,
  Wallet,
  RotateCcw,
  ShieldCheck,
  Send,
} from "lucide-react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const FAQ_LIST = [
  {
    category: "Bookings",
    q: "How do I download my ticket / M-Ticket?",
    a: "Your M-Ticket is available immediately on the Order Confirmation page, under Profile > My Tickets, and has also been sent to your registered email address.",
  },
  {
    category: "Cancellations",
    q: "How do I cancel my booking?",
    a: "Open Profile > My Tickets, select your active ticket, and choose 'Cancel Ticket'. Follow the prompts to confirm cancellation.",
  },
  {
    category: "Refunds",
    q: "How long does a refund take?",
    a: "EF Wallet refunds are processed instantly. Refunds to original payment methods (Credit Card, Debit Card, UPI, Net Banking) typically take 3 to 5 business days depending on your bank.",
  },
  {
    category: "Tickets",
    q: "Can I transfer my ticket to someone else?",
    a: "Yes! You can share the digital M-Ticket or QR code with the person attending the event or movie showtime.",
  },
  {
    category: "Wallet",
    q: "How do I activate and use EF Wallet?",
    a: "Go to Profile > EF Wallet and complete the quick 1-minute verification. Once activated, wallet credits can be applied instantly at checkout without payment gateway delays.",
  },
  {
    category: "Payments",
    q: "What if my payment failed but money was debited?",
    a: "Don't worry! In case of an incomplete transaction, your bank will automatically reverse the charge within 2-4 business days. You can also contact our support team with your transaction reference.",
  },
  {
    category: "Payments",
    q: "What payment methods are supported?",
    a: "We support Credit/Debit Cards (Visa, MasterCard, RuPay), UPI (Google Pay, PhonePe, Paytm), Net Banking across 50+ banks, and EF Wallet credits.",
  },
  {
    category: "General",
    q: "How can I report a technical issue or bug?",
    a: "You can click on 'Contact Us' or email our tech team directly at support@eventsfare.com with a screenshot and description of the issue.",
  },
];

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Bookings", "Cancellations", "Refunds", "Wallet", "Payments"];

  const filteredFaqs = FAQ_LIST.filter((item) => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesQuery =
      !searchQuery.trim() ||
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#07060a] text-white font-['Manrope',sans-serif] relative overflow-x-hidden">
      {/* Top Main Navbar */}
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-36 pb-16 px-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-semibold uppercase tracking-wider mb-5">
          <HelpCircle size={14} />
          Help &amp; Support Center
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          How can we help you today?
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed mb-8">
          Find answers to frequently asked questions, learn how to manage your bookings, and get in touch with our support team.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto">
          <div className="flex items-center h-14 w-full rounded-xl border border-zinc-800 bg-[#121218] px-5 shadow-2xl focus-within:border-red-600 transition">
            <Search size={18} className="text-zinc-500 mr-3 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, topic, e.g. 'cancellation', 'refund', 'wallet'..."
              className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-xs text-zinc-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Quick Category Feature Cards */}
      <section className="max-w-5xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div
            onClick={() => setActiveCategory("Bookings")}
            className="p-5 rounded-xl border border-[#202028] bg-[#111116] hover:border-red-900/60 transition cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-red-950/40 border border-red-800/40 flex items-center justify-center text-red-400 mb-3 group-hover:scale-105 transition">
              <Ticket size={20} />
            </div>
            <h3 className="font-bold text-sm text-white">Bookings &amp; Tickets</h3>
            <p className="text-xs text-zinc-400 mt-1">Download, transfer, and verify tickets</p>
          </div>

          <div
            onClick={() => setActiveCategory("Cancellations")}
            className="p-5 rounded-xl border border-[#202028] bg-[#111116] hover:border-red-900/60 transition cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-950/40 border border-amber-800/40 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-105 transition">
              <RotateCcw size={20} />
            </div>
            <h3 className="font-bold text-sm text-white">Cancellations</h3>
            <p className="text-xs text-zinc-400 mt-1">Cancel ticket and manage requests</p>
          </div>

          <div
            onClick={() => setActiveCategory("Wallet")}
            className="p-5 rounded-xl border border-[#202028] bg-[#111116] hover:border-red-900/60 transition cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-emerald-950/40 border border-emerald-800/40 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-105 transition">
              <Wallet size={20} />
            </div>
            <h3 className="font-bold text-sm text-white">EF Wallet</h3>
            <p className="text-xs text-zinc-400 mt-1">Instant refunds, balance, &amp; KYC</p>
          </div>

          <div
            onClick={() => setActiveCategory("Payments")}
            className="p-5 rounded-xl border border-[#202028] bg-[#111116] hover:border-red-900/60 transition cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-950/40 border border-blue-800/40 flex items-center justify-center text-blue-400 mb-3 group-hover:scale-105 transition">
              <ShieldCheck size={20} />
            </div>
            <h3 className="font-bold text-sm text-white">Security &amp; Pay</h3>
            <p className="text-xs text-zinc-400 mt-1">Safe checkout and bank reversal</p>
          </div>
        </div>
      </section>

      {/* FAQs List Section */}
      <section className="max-w-4xl mx-auto px-6 mb-20">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                activeCategory === cat
                  ? "bg-red-600 text-white shadow-lg"
                  : "bg-[#14141a] text-zinc-400 hover:text-white border border-[#262630]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#202028] bg-[#101016] overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02]"
                  >
                    <span className="font-semibold text-sm sm:text-base text-zinc-100">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-zinc-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-red-500" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-[#1a1a24] pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-zinc-500 text-sm">
              No matching questions found for "{searchQuery}". You can contact our support team below.
            </div>
          )}
        </div>
      </section>

      {/* Still Need Help Banner */}
      <section className="max-w-4xl mx-auto px-6 mb-24">
        <div className="p-8 sm:p-10 rounded-2xl border border-red-950/60 bg-gradient-to-r from-[#170a0c] via-[#100d14] to-[#120d12] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Still have questions?</h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-md leading-relaxed">
              Our customer support champions are available Mon–Sat (9 AM – 9 PM) to help you with bookings and payments.
            </p>

            <div className="flex flex-wrap gap-4 mt-4 text-xs text-zinc-300">
              <a href="tel:+918815983268" className="flex items-center gap-2 hover:text-white">
                <Phone size={14} className="text-red-500" />
                +91 88159 83268
              </a>
              <a href="mailto:support@eventsfare.com" className="flex items-center gap-2 hover:text-white">
                <Mail size={14} className="text-red-500" />
                support@eventsfare.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-xs sm:text-sm transition flex items-center gap-2"
            >
              <Send size={15} />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Footer */}
      <Footer />
    </div>
  );
}
