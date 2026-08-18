// src/Auth/AuthPage.jsx

import { useState } from "react";

import AuthImage from "./AuthImage";
import SignInCard from "./SignInCard";
import SignUpCard from "./SignUpCard";
import OtpCard from "./OtpCard";


export default function AuthPage() {

  const [activeCard, setActiveCard] = useState("signin");

  const [otpData, setOtpData] = useState(null);


  // When Sign In / Sign Up succeeds
  const handleOtp = (data) => {

    console.log("OTP DATA:", data);

    setOtpData(data);

    setActiveCard("otp");

  };


  return (
    <div className="w-full h-screen bg-black flex overflow-hidden">


      {/* =============================== */}
      {/* LEFT IMAGE */}
      {/* =============================== */}

      <AuthImage />


      {/* =============================== */}
      {/* RIGHT MAIN CARD */}
      {/* =============================== */}

      <div className="w-full md:w-1/2 h-screen flex items-center justify-center bg-black px-6">

        {/* =============================== */}
        {/* SIGN IN */}
        {/* =============================== */}

        {activeCard === "signin" && (

          <SignInCard

            onOtp={handleOtp}

            onSignUp={() => {
              setActiveCard("signup");
            }}

          />

        )}


        {/* =============================== */}
        {/* SIGN UP */}
        {/* =============================== */}

        {activeCard === "signup" && (

          <SignUpCard

            onOtp={handleOtp}

            onSignIn={() => {
              setActiveCard("signin");
            }}

          />

        )}


        {/* =============================== */}
        {/* OTP */}
        {/* =============================== */}

        {activeCard === "otp" && (

          <OtpCard

            userData={otpData}

            onBack={() => {
              setActiveCard("signin");
            }}

          />

        )}

      </div>

    </div>
  );
}
