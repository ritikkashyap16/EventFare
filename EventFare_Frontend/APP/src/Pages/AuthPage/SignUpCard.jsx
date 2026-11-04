import { useState } from "react";

export default function SignUpCard({ userData, onContinue, onSkip }) {
  const [name, setName] = useState(userData?.name || "");
  const [email, setEmail] = useState(userData?.email || "");
  const [message, setMessage] = useState("");

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

  const hasName = trimmedName.length > 0;
  const hasValidEmail = isValidEmail;

  const completion = hasName && hasValidEmail ? 100 : (hasName || hasValidEmail ? 75 : 50);
  const canSave = hasName && hasValidEmail;

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (!hasName) {
      setMessage("Please enter your name.");
      return;
    }

    if (!hasValidEmail) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (onContinue) {
      onContinue({
        ...userData,
        name: trimmedName,
        email: trimmedEmail,
      });
    }
  };

  const handleSkipClick = () => {
    if (onSkip) {
      onSkip({
        ...userData,
        name: trimmedName,
        email: trimmedEmail,
      });
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col items-center justify-center text-white">
      {/* LOGO */}
      <div className="mb-7">
        <img
          src="/images/logo.svg"
          alt="Events Fare"
          className="h-8 w-auto object-contain"
        />
      </div>

      {/* ACCOUNT INFORMATION CARD */}
      <div className="w-full bg-[#1e1e26] border border-zinc-800 rounded-2xl p-5 mb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">Account Information</h2>
          <span className="text-amber-400 text-xs font-semibold">
            {completion}% complete
          </span>
        </div>

        {/* PROGRESS BAR */}
        <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-3 overflow-hidden">
          <div
            className="h-full bg-amber-400 rounded-full transition-all duration-500"
            style={{ width: `${completion}%` }}
          />
        </div>

        {/* INFORMATION MESSAGE */}
        <div className="w-full border border-zinc-700/50 bg-[#16161c] rounded-xl p-3.5 mt-4 flex items-center gap-3">
          <div className="w-5 h-5 min-w-[1.25rem] border border-zinc-400 rounded-full flex items-center justify-center text-zinc-300 text-[10px] font-bold">
            i
          </div>
          <p className="text-xs text-zinc-300 leading-snug">
            Add your email to redeem codes & gift vouchers at checkout
          </p>
        </div>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="w-full space-y-5">
        {/* NAME */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-white">Name</label>
            <span className="text-xs text-zinc-400">Required</span>
          </div>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setMessage("");
            }}
            placeholder="Enter your name"
            className="w-full bg-[#131316] border border-zinc-800 rounded-lg px-3.5 py-3 text-sm text-white placeholder-zinc-600 outline-none focus:border-zinc-600 transition"
          />
        </div>

        {/* EMAIL */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-white">Email Address</label>
            <span className="text-xs text-zinc-400">Required</span>
          </div>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
            }}
            placeholder="you@example.com"
            className="w-full bg-[#131316] border border-zinc-800 rounded-lg px-3.5 py-3 text-sm text-white placeholder-zinc-600 outline-none focus:border-zinc-600 transition"
          />
          <p className="text-[11px] text-zinc-400 mt-2 leading-tight">
            Your email is only used to deliver redeem codes and gift vouchers.
          </p>
        </div>

        {/* ERROR */}
        {message && (
          <p className="text-red-400 text-xs text-center mt-1">
            {message}
          </p>
        )}

        {/* BUTTONS ROW (SAVE EMAIL + SKIP) */}
        <div className="flex items-center gap-3 mt-4">
          <button
            type="submit"
            disabled={!canSave}
            className={`flex-1 py-3 rounded-lg text-sm font-semibold transition cursor-pointer ${
              canSave
                ? "bg-[#eab308] hover:bg-amber-400 text-black"
                : "bg-[#eab308]/80 hover:bg-[#eab308] text-black cursor-pointer"
            }`}
          >
            Save Email
          </button>

          <button
            type="button"
            onClick={handleSkipClick}
            className="px-6 py-3 bg-transparent border border-zinc-700/80 hover:bg-zinc-800/60 rounded-lg text-white text-sm font-medium transition cursor-pointer"
          >
            Skip
          </button>
        </div>
      </form>
    </div>
  );
}