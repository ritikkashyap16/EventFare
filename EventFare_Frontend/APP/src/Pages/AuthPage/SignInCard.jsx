import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signin } from "./AuthPage_data";
import { saveAuthSession } from "../../utils/authStorage.js";

const PHONE_PATTERN = /^[6-9]\d{9}$/;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

export default function SignInCard({ onOtp, onGoogleSignIn }) {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleClick = (e) => {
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!PHONE_PATTERN.test(phone)) {
      setMessage("Enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await signin({ phone });

      if (response.success) {
        // Same shape the old card passed up: { phone }
        onOtp({ phone, countryCode: "+91", ...response.data });
        return;
      }
      setMessage(response.message || "Could not send the OTP. Please try again.");
    } catch {
      setMessage("Could not send the OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[362px] text-white">
      <img src="/images/logo.svg" alt="EventsFare" className="mx-auto h-12 w-auto" />

      <h1 className="mt-5 text-center text-[32px] font-semibold leading-tight">Sign In</h1>

      <button
        type="button"
        onClick={handleGoogleClick}
        className={`mt-9 flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-[4px] border-[1.5px] border-[#565669] bg-transparent text-[15px] font-bold text-white transition hover:bg-white/5 ${focusRing}`}
      >
        <GoogleIcon />
        Continue with Google
      </button>

      <div className="mt-7 flex items-center gap-4" aria-hidden="true">
        <span className="h-px flex-1 bg-[#565669]" />
        <span className="text-sm text-[#565669]">OR</span>
        <span className="h-px flex-1 bg-[#565669]" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6">
        <label htmlFor="phone" className="mb-2 block text-base text-white">
          Phone Number
        </label>

        <div className="flex h-14 w-full items-center rounded-[4px] border border-[#353540] bg-[#141418] px-6 transition focus-within:border-[#fcfc65]/70">
          <span className="mr-6 text-sm text-[#a6a6b9]">+91</span>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            autoFocus
            maxLength={10}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, ""));
              setMessage("");
            }}
            aria-invalid={Boolean(message)}
            aria-describedby={message ? "phone-message" : undefined}
            className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-white outline-none"
          />
        </div>

        {message && (
          <p id="phone-message" role="alert" className="mt-2 text-[13px] text-red-400">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className={`mt-10 h-14 w-full cursor-pointer rounded-[4px] border-0 bg-[#fcfc65] text-[15px] font-bold text-black transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-30 ${focusRing}`}
        >
          {loading ? "Sending OTP..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}
