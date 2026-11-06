import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { signin, verifyOtp } from "./AuthPage_data";
import OtpInput from "../../components/OtpInput.jsx";

const OTP_LENGTH = 4;
const RESEND_SECONDS = 30;

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function OtpCard({ userData, onBack, onVerified }) {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  // Resend countdown
  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [secondsLeft]);

  const canResend = secondsLeft <= 0;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (otp.length !== OTP_LENGTH) {
      setMessage({ type: "error", text: "Please enter the complete OTP" });
      return;
    }

    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await verifyOtp({ otp, ...userData });

      if (response.success) {
        onVerified({
          newUser: response.data?.newUser ?? response.newUser,
          user: response.data?.user ?? response.user,
        });
        return;
      }
      setMessage({ type: "error", text: response.message || "Invalid OTP. Please try again." });
    } catch {
      setMessage({ type: "error", text: "Could not verify the OTP. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;

    try {
      await signin(userData); // sends a fresh OTP
      setOtp("");
      setSecondsLeft(RESEND_SECONDS);
      setMessage({ type: "info", text: "OTP resent successfully" });
    } catch {
      setMessage({ type: "error", text: "Could not resend the OTP. Please try again." });
    }
  };

  return (
    <div className="w-full max-w-[362px] text-white">
      <img src="/images/logo.svg" alt="EventsFare" className="mx-auto h-12 w-auto" />

      <h1 className="mt-7 text-center text-2xl font-semibold text-[#e8e8ec]">Enter OTP</h1>
      <p className="mt-5 text-center text-base text-[#d8d8dd]">
        Enter the {OTP_LENGTH}-digit code sent to your number.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8">
        <OtpInput
          length={OTP_LENGTH}
          value={otp}
          onChange={(value) => {
            setOtp(value);
            setMessage({ type: "", text: "" });
          }}
        />

        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-[#9797aa]">
            Didn&apos;t receive the code?{" "}
            {!canResend && (
              <span className="text-[#454555]">0:{String(secondsLeft).padStart(2, "0")}</span>
            )}
          </span>

          <button
            type="button"
            onClick={handleResend}
            disabled={!canResend}
            className={`cursor-pointer border-0 bg-transparent p-0 text-sm transition-colors disabled:cursor-not-allowed disabled:text-[#454555] ${
              canResend ? "text-[#fcfc65]" : ""
            } ${focusRing}`}
          >
            Resend
          </button>
        </div>

        {message.text && (
          <p
            role={message.type === "error" ? "alert" : "status"}
            className={`mt-4 text-center text-[13px] ${
              message.type === "error" ? "text-red-400" : "text-[#bcbcc6]"
            }`}
          >
            {message.text}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || otp.length !== OTP_LENGTH}
          className={`mt-7 h-14 w-full cursor-pointer rounded-[4px] border-0 bg-[#fcfc65] text-[15px] font-bold text-black transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-30 ${focusRing}`}
        >
          {loading ? "Verifying..." : "Verify"}
        </button>

        <button
          type="button"
          onClick={onBack}
          className={`mx-auto mt-5 flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-sm text-[#9797aa] transition-colors hover:text-white ${focusRing}`}
        >
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          Back to login
        </button>
      </form>
    </div>
  );
}