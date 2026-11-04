import { useState } from "react";
import { signin } from "./AuthPage_data";

export default function SignInCard({ onOtp, onGoogleSignIn }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phone || phone.trim().length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await signin({ phone });
      if (res.success) {
        onOtp({ phone });
      } else {
        setError(res.message || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col items-center justify-center text-white">
      {/* Logo */}
      <div className="mb-7">
        <img
          src="/images/logo.svg"
          alt="Events Fare"
          className="h-8 w-auto object-contain"
        />
      </div>

      {/* Heading */}
      <h1 className="text-2xl font-bold text-white mb-7">Sign In</h1>

      {/* Continue with Google */}
      <button
        type="button"
        onClick={onGoogleSignIn || (() => onOtp({ phone: "9999999999" }))}
        className="w-full bg-[#0c0c0e] hover:bg-[#18181b] border border-zinc-800 text-white text-sm font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-3 transition cursor-pointer mb-6"
      >
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.25v3.13C3.26 21.3 7.37 24 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.63H1.25C.45 8.24 0 10.06 0 12s.45 3.76 1.25 5.37l4.03-3.13z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.26 2.7 1.25 6.63l4.03 3.13c.95-2.85 3.6-4.96 6.72-4.96z"
          />
        </svg>
        <span>Continue with Google</span>
      </button>

      {/* Divider */}
      <div className="w-full flex items-center gap-4 mb-6">
        <div className="h-[1px] bg-zinc-800 flex-1" />
        <span className="text-xs text-zinc-500 font-medium tracking-wider">OR</span>
        <div className="h-[1px] bg-zinc-800 flex-1" />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full space-y-6">
        <div>
          <label className="block text-xs text-gray-300 font-medium mb-2 text-left">
            Phone Number
          </label>
          <div className="flex items-center bg-[#131316] border border-zinc-800 rounded-lg px-3.5 py-3 focus-within:border-zinc-600 transition">
            <span className="text-gray-300 text-sm font-medium mr-2.5">+91</span>
            <span className="text-zinc-600 mr-2.5 font-light">|</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError("");
              }}
              placeholder=""
              className="bg-transparent text-white placeholder-zinc-500 text-sm outline-none w-full"
            />
          </div>
          {error && <p className="text-red-400 text-xs mt-1.5 text-left">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#ffff55] hover:bg-[#efef45] text-black font-semibold text-sm py-3 px-4 rounded-lg transition cursor-pointer disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}