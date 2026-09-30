// src/Auth/OtpCard.jsx

import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { verifyOtp } from "./AuthPage_data";
import OtpInput from "../../components/OtpInput.jsx";

const OTP_EXPIRY_MINUTES = 5;
const OTP_EXPIRY_SECONDS = OTP_EXPIRY_MINUTES * 60;

export default function OtpCard({ userData, onBack, onVerified }) {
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

    return `${minutes}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  };

  // VERIFY OTP
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^\d{4}$/.test(otp)) {
      setMessage("Please enter the complete OTP");
      return;
    }

    if (timeLeft <= 0) {
      setMessage("OTP has expired. Please resend the code.");
      return;
    }

    setLoading(true);
    setMessage("");

    const response = await verifyOtp({
      otp,
      ...userData,
    });

    console.log("OTP RESPONSE:", response);

    setLoading(false);

    if (response.success) {
      onVerified({
        newUser: response.data?.newUser ?? response.newUser,
        user: response.data?.user ?? response.user,
      });
      return;
    }

    setMessage(response.message);
  };

  // RESEND OTP
  const handleResend = () => {
    if (timeLeft > 0) return;

    console.log("RESEND OTP FOR:", userData);

    setOtp("");

    setMessage("OTP resent successfully");

    setTimeLeft(OTP_EXPIRY_SECONDS);

  };

  return (
    <div className="w-full max-w-md">

      {/* LOGO */}
      <div className="text-center mb-9">
        <img
          src="/images/logo.svg"
          alt="EventsFare"
          className="w-40 mx-auto"
        />
      </div>

      {/* HEADING */}
      <div className="text-center">

        <h1 className="text-2xl font-semibold text-white">
          Enter OTP
        </h1>

        <p className="text-gray-400 mt-3">
          We sent a 4-digit code to your number.
          Enter it below to verify your account.
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8"
      >

        {/* EXPIRY */}
        <div className="flex justify-center items-center gap-2 mb-5">

          <span className="text-gray-500 text-sm">
            Your OTP expires in
          </span>

          <span className="text-gray-300 text-sm font-medium">
            {formatTime(timeLeft)}
          </span>

        </div>

        {/* OTP BOXES */}
        <OtpInput value={otp} onChange={(value) => { setOtp(value); setMessage(""); }} />

        {/* VERIFY */}
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-8 bg-[#FCFC65] text-black py-3 rounded-lg font-semibold cursor-pointer hover:bg-yellow-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        {/* RESEND */}
        <div className="flex items-center justify-between mt-5">

          <span className="text-gray-500 text-sm">
            Didn't receive the code?
          </span>

          <div className="flex items-center gap-3">

            <span className="text-gray-300 text-sm font-medium">
              {formatTime(timeLeft)}
            </span>

            <button
              type="button"
              onClick={handleResend}
              disabled={timeLeft > 0}
              className={`${timeLeft > 0 ? "text-gray-600 cursor-not-allowed" : "text-yellow-200 hover:text-yellow-100 cursor-pointer"} text-sm font-medium transition`}
            >
              Resend code
            </button>

          </div>

        </div>

        {/* MESSAGE */}
        {message && (
          <p className="text-center text-sm text-gray-300 mt-5">
            {message}
          </p>
        )}

        {/* Return to phone entry */}
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 mt-7 text-gray-400 text-sm hover:text-white cursor-pointer transition"
        >
          <ArrowLeft size={17} strokeWidth={2} />
          <span>Back to login</span>
        </button>

      </form>
    </div>
  );
}
