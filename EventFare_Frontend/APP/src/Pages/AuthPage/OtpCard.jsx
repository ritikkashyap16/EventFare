// src/Auth/OtpCard.jsx

import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { verifyOtp } from "./AuthPage_data";

const OTP_EXPIRY_MINUTES = 5;
const OTP_EXPIRY_SECONDS = OTP_EXPIRY_MINUTES * 60;

export default function OtpCard({ userData, onBack }) {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [timeLeft, setTimeLeft] = useState(OTP_EXPIRY_SECONDS);

  const inputRefs = useRef([]);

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

  // OTP INPUT
  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];

    newOtp[index] = value.slice(-1);

    setOtp(newOtp);
    setMessage("");

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // BACKSPACE
  const handleKeyDown = (e, index) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // PASTE OTP
  const handlePaste = (e) => {
    e.preventDefault();

    const pastedData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedData) return;

    const newOtp = ["", "", "", "", "", ""];

    pastedData.split("").forEach((digit, index) => {
      newOtp[index] = digit;
    });

    setOtp(newOtp);

    const nextIndex = Math.min(
      pastedData.length,
      5
    );

    inputRefs.current[nextIndex]?.focus();
  };

  // VERIFY OTP
  const handleSubmit = async (e) => {
    e.preventDefault();

    const otpValue = otp.join("");

    if (otpValue.length !== 6) {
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
      otp: otpValue,
      ...userData,
    });

    console.log("OTP RESPONSE:", response);

    setLoading(false);

    if (response.success) {
      navigate("/home");
      return;
    }

    setMessage(response.message);
  };

  // RESEND OTP
  const handleResend = () => {
    if (timeLeft > 0) return;

    console.log("RESEND OTP FOR:", userData);

    setOtp(["", "", "", "", "", ""]);

    setMessage("OTP resent successfully");

    setTimeLeft(OTP_EXPIRY_SECONDS);

    inputRefs.current[0]?.focus();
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
          We sent a 5-digit code to your number.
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
        <div
          className="flex justify-center gap-3"
          onPaste={handlePaste}
        >
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) =>
                handleChange(
                  e.target.value,
                  index
                )
              }
              onKeyDown={(e) =>
                handleKeyDown(
                  e,
                  index
                )
              }
              className="w-12 h-14 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-xl text-center outline-none focus:border-zinc-600 transition"
            />
          ))}
        </div>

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

        {/* BACK TO SIGN UP - BOTTOM LEFT */}
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 mt-7 text-gray-400 text-sm hover:text-white cursor-pointer transition"
        >
          <ArrowLeft size={17} strokeWidth={2} />
          <span>Back to Sign Up</span>
        </button>

      </form>
    </div>
  );
}
