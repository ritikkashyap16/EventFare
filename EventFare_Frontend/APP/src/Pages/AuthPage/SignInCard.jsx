// src/Auth/AccountInformationCard.jsx

import { useState } from "react";

export default function AccountInformationCard({ userData, onContinue }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

  const hasName = trimmedName.length > 0;
  const hasValidEmail = isValidEmail;

  const completion =
    hasName && hasValidEmail
      ? 100
      : hasName || hasValidEmail
      ? 75
      : 50;

  const canSave = hasName && hasValidEmail;

  const handleCompleteSignup = (e) => {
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

    const updatedUserData = {
      ...userData,
      name: trimmedName,
      email: trimmedEmail,
    };

    console.log("ACCOUNT INFORMATION:", updatedUserData);

    if (onContinue) {
      onContinue(updatedUserData);
    }
  };

  const handleSkip = () => {
    setMessage("");

    const updatedUserData = {
      ...userData,
      name: trimmedName,
      email: trimmedEmail,
    };

    if (onContinue) {
      onContinue(updatedUserData);
    }
  };

  const handleContinue = () => {
    setMessage("");

    const updatedUserData = {
      ...userData,
      name: trimmedName,
      email: trimmedEmail,
    };

    if (onContinue) {
      onContinue(updatedUserData);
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

      {/* ACCOUNT INFORMATION CARD */}
      <div className="w-full h-[100vh] rounded-2xl p-[5%] flex flex-col">

        {/* TOP INFORMATION CARD */}
        <div className="w-full border border-zinc-800 rounded-xl p-[5%] bg-[#25252C]">

          <div className="flex items-center justify-between gap-[4%]">

            <h1 className="text-xl font-medium text-white">
              Account Information
            </h1>

            <span className="text-yellow-300 text-lg font-semibold whitespace-nowrap">
              {completion}% complete
            </span>

          </div>

          {/* PROGRESS BAR */}
          <div className="w-full h-[0.7rem] bg-zinc-800 rounded-full mt-[5%] overflow-hidden">
            <div
              className="h-full bg-yellow-300 rounded-full transition-all duration-500"
              style={{ width: `${completion}%` }}
            />
          </div>

          {/* INFORMATION MESSAGE */}
          <div className="w-full border border-yellow-300/10 rounded-lg p-[5%] mt-[7%]">

            <div className="flex items-start gap-[5%]">

              <div className="w-[1.8rem] h-[1.8rem] min-w-[1.8rem] border-2 border-white rounded-full flex items-center justify-center text-white text-sm font-semibold">
                !
              </div>

              <p className="text-base leading-relaxed text-white">
                Add your email to redeem codes & gift vouchers at checkout
              </p>

            </div>

          </div>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleCompleteSignup}
          className="w-full flex flex-col flex-1 mt-[7%]"
        >

          {/* NAME */}
          <div className="w-full">

            <div className="flex items-center justify-between gap-[4%] mb-[2%]">

              <label className="text-lg font-semibold text-white">
                Name
              </label>

              <span className="text-base text-white">
                Required
              </span>

            </div>

            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setMessage("");
              }}
              placeholder="Enter your name"
              className="w-full h-[3.62rem] bg-zinc-900 border border-zinc-700 rounded-lg px-[5%] text-base text-white placeholder:text-gray-500 outline-none focus:border-zinc-500 transition"
            />

          </div>

          {/* EMAIL */}
          <div className="w-full mt-[5%]">

            <div className="flex items-center justify-between gap-[4%] mb-[2%]">

              <label className="text-lg font-semibold text-white">
                Email Address
              </label>

              <span className="text-base text-white">
                Required
              </span>

            </div>

            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
              placeholder="you@example.com"
              className="w-full h-[3.62rem] bg-zinc-900 border border-zinc-700 rounded-lg px-[5%] text-base text-white placeholder:text-gray-500 outline-none focus:border-zinc-500 transition"
            />

          </div>

          {/* HELPER TEXT */}
          <p className="text-sm text-white mt-[3%] leading-relaxed">
            Your email is only used to deliver redeem codes and gift vouchers.
          </p>

          {/* ERROR */}
          {message && (
            <p className="text-red-400 text-sm text-center mt-[2%]">
              {message}
            </p>
          )}

          {/* COMPLETE + SKIP */}
          <div className="w-full flex gap-[4%] mt-auto">

            <button
              type="submit"
              disabled={!canSave}
              className={`flex-1 h-[3.62rem] text-black rounded-lg text-lg font-semibold transition ${
                canSave
                  ? "bg-yellow-300 hover:bg-yellow-200 cursor-pointer"
                  : "bg-yellow-500 cursor-not-allowed"
              }`}
            >
              Complete Signup
            </button>

            <button
              type="button"
              onClick={handleSkip}
              className="w-[25%] h-[3.62rem] bg-transparent border border-zinc-700 rounded-lg text-white text-lg font-semibold cursor-pointer hover:bg-zinc-900 transition"
            >
              Skip
            </button>

          </div>

          {/* CONTINUE TO DASHBOARD */}
          <button
            type="button"
            onClick={handleContinue}
            className="w-full h-[3.62rem] mt-[7%] bg-transparent border border-zinc-700 rounded-lg text-white text-lg font-semibold cursor-pointer hover:bg-zinc-900 transition"
          >
            Continue to Dashboard
          </button>

        </form>

      </div>

    </div>
  );
}