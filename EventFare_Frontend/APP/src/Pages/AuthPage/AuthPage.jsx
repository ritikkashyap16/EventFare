import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthImage from "./AuthImage";
import SignInCard from "./SignInCard";
import SignUpCard from "./SignUpCard";
import OtpCard from "./OtpCard";
import EmailOtpCard from "./EmailOtpCard";
import { saveAuthSession } from "../../utils/authStorage.js";

export default function AuthPage({ initialCard = "signin" }) {
  const navigate = useNavigate();
  const [activeCard, setActiveCard] = useState(initialCard);
  const [otpData, setOtpData] = useState(null);

  const handlePhoneOtp = (data) => {
    setOtpData(data);
    setActiveCard("otp");
  };

  const handleGoogleSignIn = () => {
    saveAuthSession({
      name: "Google User",
      email: "googleuser@gmail.com",
      phone: "9999999999",
      countryCode: "+91",
      isGoogleAuth: true,
    });
    navigate("/home");
  };

  return (
    <div className="flex min-h-screen w-full bg-[#010108] font-['Inter']">
      {/* LEFT IMAGE */}
      <AuthImage step={activeCard} activeCard={activeCard} />

      {/* RIGHT MAIN CARD */}
      <div className="flex min-h-screen w-full items-center justify-center bg-[#010108] px-6 py-10 md:w-1/2">
        {activeCard === "signin" && (
          <SignInCard onOtp={handlePhoneOtp} onGoogleSignIn={handleGoogleSignIn} />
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
              saveAuthSession(user || { phone: otpData?.phone || "" });
              navigate("/home");
            }}
            onSkip={(user) => {
              saveAuthSession(user || { phone: otpData?.phone || "" });
              navigate("/home");
            }}
            onGoogleSignIn={handleGoogleSignIn}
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
