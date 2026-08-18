// src/Auth/SignInCard.jsx

import { useState } from "react";
import { signin } from "./AuthPage_data";

export default function SignInCard({ onOtp, onSignUp }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!phone || phone.length !== 10) {
      setMessage("Please enter a valid 10-digit phone number");
      return;
    }

    setLoading(true);
    setMessage("");

    const response = await signin({
      phone: phone,
    });

    console.log("SIGN IN RESPONSE:", response);

    setLoading(false);

    if (response.success) {
      onOtp({
        phone: phone,
      });
    } else {
      setMessage(response.message);
    }
  };

  return (
    <div className="w-full max-w-[30.8rem] text-white scale-[0.75] origin-center">

      {/* LOGO */}
      <div className="text-center mb-7">
        <img
          src="/images/logo.svg"
          alt="EventsFare"
          className="w-50 mx-auto"
        />
      </div>

      {/* TITLE */}
      <div className="text-center mb-7">
        <h1 className="text-3xl font-bold text-white">
          Sign In
        </h1>
      </div>

      <form onSubmit={handleSubmit}>

        {/* PHONE NUMBER */}
        <div className="mb-[1.21rem]">

          <label className="block text-xl font-semibold text-white mb-2">
            Phone Number
          </label>

          <div className="w-full h-[3.62rem] flex items-center bg-zinc-900 border border-zinc-700 rounded-lg">

            {/* COUNTRY CODE */}
            <span className="text-gray-400 text-lg px-5">
              +91
            </span>

            {/* DIVIDER */}
            <div className="h-6 w-px bg-zinc-600" />

            {/* PHONE */}
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                const value = e.target.value
                  .replace(/\D/g, "")
                  .slice(0, 10);

                setPhone(value);
                setMessage("");
              }}
              maxLength={10}
              className="flex-1 h-full bg-transparent px-4 text-lg text-white outline-none placeholder:text-gray-400"
            />

          </div>

        </div>

        {/* SIGN IN BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-[3.62rem] bg-yellow-300 text-black rounded-lg text-xl font-semibold cursor-pointer hover:bg-yellow-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Sending OTP..." : "Sign in"}
        </button>

        {/* ERROR */}
        {message && (
          <p className="text-red-400 text-sm text-center mt-3">
            {message}
          </p>
        )}

        {/* OR */}
        <div className="flex items-center gap-4 py-8">

          <div className="flex-1 h-px bg-zinc-700" />

          <span className="text-gray-500 text-lg">
            OR
          </span>

          <div className="flex-1 h-px bg-zinc-700" />

        </div>

        {/* GOOGLE */}
        <button
          type="button"
          className="w-full h-[3.62rem] bg-transparent border border-zinc-700 rounded-lg flex items-center justify-center gap-4 text-white text-lg font-semibold cursor-pointer hover:bg-zinc-900 transition"
        >

          <span className="text-xl font-bold">
            G
          </span>

          Continue with Google

        </button>

        {/* SIGN UP */}
        <p className="text-gray-400 text-lg mt-7">
          Don't have an account?{" "}

          <button
            type="button"
            onClick={onSignUp}
            className="text-yellow-300 font-semibold cursor-pointer hover:text-yellow-200 transition"
          >
            Sign Up
          </button>
        </p>

      </form>

    </div>
  );
}
