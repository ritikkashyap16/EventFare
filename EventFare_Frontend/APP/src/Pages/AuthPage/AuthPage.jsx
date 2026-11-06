import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthImage from "./AuthImage";
import SignInCard from "./SignInCard";
import SignUpCard from "./SignUpCard";
import OtpCard from "./OtpCard";
import { saveAuthSession } from "../../utils/authStorage.js";

export default function AuthPage() {
  const navigate = useNavigate();

  const [activeCard, setActiveCard] = useState("signin");
  const [otpData, setOtpData] = useState(null);

  // Phone number accepted -> go to OTP
  const handleOtp = (data) => {
    setOtpData(data);
    setActiveCard("otp");
  };

  return (
    <div className="flex min-h-screen w-full bg-[#010108] font-['Inter']">
     
      <AuthImage step={activeCard} />

   
      <div className="flex min-h-screen w-full items-center justify-center bg-[#010108] px-6 py-10 md:w-1/2">
        {activeCard === "signin" && <SignInCard onOtp={handleOtp} />}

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

        {activeCard === "signup" && (
          <SignUpCard
            userData={otpData}
            onContinue={(user) => {
              saveAuthSession(user);
              navigate("/profile");
            }}
          />
        )}
      </div>
    </div>
  );
}