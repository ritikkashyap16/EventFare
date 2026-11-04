import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { verifyOtp } from "./AuthPage_data";
import OtpInput from "../../components/OtpInput.jsx";

const OTP_EXPIRY_SECONDS = 30;

export default function EmailOtpCard({ userData, onBack, onVerified }) {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [timeLeft, setTimeLeft] = useState(OTP_EXPIRY_SECONDS);

  // OTP TIMER
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // FORMAT TIMER
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  // VERIFY OTP
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^\d{4}$/.test(otp)) {
      setMessage("Please enter the complete 4-digit code.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await verifyOtp({
        otp,
        ...userData,
      });

      setLoading(false);

      if (response.success) {
        onVerified(userData);
        return;
      }

      setMessage(response.message || "Invalid verification code");
    } catch (err) {
      setLoading(false);
      setMessage("Verification failed. Please try again.");
    }
  };

  // RESEND OTP
  const handleResend = () => {
    if (timeLeft > 0) return;

    setOtp("");
    setMessage("Verification code resent to your email.");
    setTimeLeft(OTP_EXPIRY_SECONDS);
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

      {/* HEADING */}
      <h1 className="text-2xl font-bold text-white mb-2">Email Verification Code</h1>

      {/* SUBTITLE */}
      <p className="text-xs text-zinc-400 mb-7 text-center">
        Enter the 4-digit code sent to your email.
      </p>

      <form onSubmit={handleSubmit} className="w-full space-y-6">
        {/* OTP INPUT BOXES */}
        <OtpInput
          value={otp}
          onChange={(value) => {
            setOtp(value);
            setMessage("");
          }}
          length={4}
        />

        {/* TIMER AND RESEND ROW */}
        <div className="w-full flex items-center justify-between text-xs px-1">
          <div className="flex items-center gap-1.5 text-zinc-500">
            <span>Didn't receive the code?</span>
            <span className="text-zinc-400 font-medium">
              {formatTime(timeLeft)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleResend}
            disabled={timeLeft > 0}
            className={`${
              timeLeft > 0
                ? "text-zinc-600 cursor-not-allowed"
                : "text-zinc-400 hover:text-white cursor-pointer font-medium"
            } transition`}
          >
            Resend
          </button>
        </div>

        {/* MESSAGE */}
        {message && (
          <p className="text-center text-xs text-red-400 mt-2">{message}</p>
        )}

        {/* VERIFY BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg text-sm font-semibold transition cursor-pointer ${
            otp.length === 4
              ? "bg-[#ffff55] hover:bg-[#efef45] text-black"
              : "bg-zinc-700 text-zinc-400 cursor-not-allowed"
          }`}
        >
          {loading ? "Verifying..." : "Verify"}
        </button>

        {/* BACK BUTTON */}
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-zinc-500 text-xs hover:text-white cursor-pointer transition"
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </button>
        </div>
      </form>
    </div>
  );
}
