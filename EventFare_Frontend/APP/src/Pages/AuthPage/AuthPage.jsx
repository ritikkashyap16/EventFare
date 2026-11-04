import { useState } from "react";
import AuthImage from "./AuthImage";
import SignInCard from "./SignInCard";
import SignUpCard from "./SignUpCard";
import OtpCard from "./OtpCard";
import EmailOtpCard from "./EmailOtpCard";
import { useNavigate } from "react-router-dom";
import { saveAuthSession } from "../../utils/authStorage.js";

export default function AuthPage() {
  const navigate = useNavigate();
  const [activeCard, setActiveCard] = useState("signin");
  const [otpData, setOtpData] = useState(null);

  const handlePhoneOtp = (data) => {
    console.log("PHONE OTP DATA:", data);
    setOtpData(data);
    setActiveCard("otp");
  };

  return (
    <div className="w-full h-screen bg-black flex overflow-hidden">
      {/* LEFT IMAGE */}
      <AuthImage activeCard={activeCard} />

      {/* RIGHT MAIN CARD */}
      <div className="w-full md:w-1/2 h-screen flex items-center justify-center bg-black px-6">
        {activeCard === "signin" && (
          <SignInCard onOtp={handlePhoneOtp} />
        )}

        {activeCard === "otp" && (
          <OtpCard
            userData={otpData}
            onBack={() => setActiveCard("signin")}
            onVerified={(result) => {
              setOtpData((prev) => ({ ...prev, ...(result?.user || {}) }));
              setActiveCard("signup");
            }}
          />
        )}

        {activeCard === "signup" && (
          <SignUpCard
            userData={otpData}
            onContinue={(user) => {
              setOtpData(user);
              setActiveCard("email_verification");
            }}
            onSkip={(user) => {
              saveAuthSession(user || { phone: otpData?.phone || "" });
              navigate("/home");
            }}
          />
        )}

        {activeCard === "email_verification" && (
          <EmailOtpCard
            userData={otpData}
            onBack={() => setActiveCard("signup")}
            onVerified={(user) => {
              saveAuthSession(user);
              navigate("/home");
            }}
          />
        )}
      </div>
    </div>
  );
}
