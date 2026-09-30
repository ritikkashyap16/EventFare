// src/Auth/AuthPage.jsx

import { useState } from "react";

import AuthImage from "./AuthImage";
import SignInCard from "./SignInCard";
import SignUpCard from "./SignUpCard";
import OtpCard from "./OtpCard";
import { useNavigate } from "react-router-dom";
import { saveAuthSession } from "../../utils/authStorage.js";


export default function AuthPage() {
  const navigate = useNavigate();

  const [activeCard, setActiveCard] = useState("signin");

  const [otpData, setOtpData] = useState(null);


  // Phone verification starts the only path into account completion.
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

        {activeCard === "signin" && (
          <SignInCard onOtp={handleOtp} />
        )}

        {activeCard === "signup" && (
          <SignUpCard
            userData={otpData}
            onContinue={(user) => {
              saveAuthSession(user);
              navigate("/profile");
            }}
          />
        )}

        {activeCard === "otp" && (
          <OtpCard
            userData={otpData}
            onBack={() => setActiveCard("signin")}
            onVerified={(result) => {
              if (result.newUser) {
                setActiveCard("signup");
                return;
              }
              saveAuthSession(result.user || { phone: otpData.phone });
              navigate("/profile");
            }}
          />
        )}

      </div>

    </div>
  );
}
