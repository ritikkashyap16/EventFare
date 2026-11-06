import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleIcon } from "./SignInCard";
import { saveAuthSession } from "../../utils/authStorage.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "h-14 w-full rounded-[4px] border border-[#353540] bg-[#141418] px-6 text-sm text-white placeholder:text-[#a6a6b9] outline-none transition focus:border-[#fcfc65]/70";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function SignUpCard({ userData, onContinue, onSkip, onGoogleSignIn }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();

  const hasName = trimmedName.length > 0;
  const hasValidEmail = EMAIL_PATTERN.test(trimmedEmail);

  const completion = 50 + (hasName ? 25 : 0) + (hasValidEmail ? 25 : 0);

  const handleGoogleAuth = (e) => {
    e.preventDefault();
    if (onGoogleSignIn) {
      onGoogleSignIn();
      return;
    }
    saveAuthSession({
      name: "Google User",
      email: "googleuser@gmail.com",
      phone: "9999999999",
      countryCode: "+91",
      isGoogleAuth: true,
    });
    navigate("/home");
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!hasValidEmail) {
      setMessage("Please enter a valid email address.");
      return;
    }

    onContinue({ ...userData, name: trimmedName, email: trimmedEmail });
  };

  const handleSkip = () => {
    if (onSkip) {
      onSkip({ ...userData });
    } else {
      onContinue({ ...userData });
    }
  };

  return (
    <div className="w-full max-w-[400px] text-white">
      <img src="/images/logo.svg" alt="EventsFare" className="mx-auto h-12 w-auto" />

      <section
        aria-label="Account progress"
        className="mt-9 rounded-lg border border-[#25252c] bg-[#141418] p-6"
      >
        <div className="flex items-center justify-between gap-4 text-sm">
          <h2 className="m-0 text-sm font-normal text-white">Account Information</h2>
          <span className="whitespace-nowrap font-bold text-[#fcfc65]">{completion}% complete</span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={completion}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#25252c]"
        >
          <div
            className="h-full rounded-full bg-[#fcfc65] transition-all duration-500"
            style={{ width: `${completion}%` }}
          />
        </div>

        <p className="mt-4 flex items-start gap-3 rounded-[4px] border border-[#2b2b20] px-4 py-4 text-sm leading-5 text-[#e8e8ec]">
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="7" x2="12" y2="13" strokeLinecap="round" />
            <circle cx="12" cy="17" r="0.8" fill="currentColor" />
          </svg>
          Add your email to redeem codes &amp; gift vouchers at checkout
        </p>
      </section>

      {/* Form */}
      <form onSubmit={handleSave} noValidate className="mt-9">
        <label htmlFor="signup-name" className="mb-3 block text-base text-white">
          Name
        </label>
        <input
          id="signup-name"
          type="text"
          autoComplete="name"
          autoFocus
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setMessage("");
          }}
          placeholder="Your name"
          className={inputClass}
        />

        <label htmlFor="signup-email" className="mb-3 mt-4 block text-base text-white">
          Email Address
        </label>
        <input
          id="signup-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setMessage("");
          }}
          placeholder="Your email address"
          aria-invalid={Boolean(message)}
          aria-describedby={message ? "signup-message" : undefined}
          className={inputClass}
        />

        <p className="mt-3 text-xs text-white">
          Your email is only used to deliver redeem codes and gift vouchers.
        </p>

        {message && (
          <p id="signup-message" role="alert" className="mt-2 text-[13px] text-red-400">
            {message}
          </p>
        )}

        <div className="mt-5 flex gap-3">
          <button
            type="submit"
            disabled={!hasValidEmail}
            className={`h-12 flex-1 cursor-pointer rounded-[4px] border-0 bg-[#fcfc65] text-sm font-bold text-black transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-30 ${focusRing}`}
          >
            Save Email
          </button>

          <button
            type="button"
            onClick={handleSkip}
            className={`h-12 w-[79px] cursor-pointer rounded-[4px] border border-[#565669] bg-transparent text-sm text-white transition hover:bg-white/5 ${focusRing}`}
          >
            Skip
          </button>
        </div>
      </form>

      <div className="mt-7 flex items-center gap-4" aria-hidden="true">
        <span className="h-px flex-1 bg-[#565669]" />
        <span className="text-sm text-[#565669]">OR</span>
        <span className="h-px flex-1 bg-[#565669]" />
      </div>

      <button
        type="button"
        onClick={handleGoogleAuth}
        className={`mt-6 flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-[4px] border-[1.5px] border-[#565669] bg-transparent text-[15px] font-bold text-white transition hover:bg-white/5 ${focusRing}`}
      >
        <GoogleIcon />
        Continue with Google
      </button>
    </div>
  );
}
