const STEP_IMAGES = {
  signin: "/images/loginpageBg.jpg",
  otp: "/images/loginOtpBg.jpg",
  signup: "/images/loginEmailBg.jpg",
  email_verification: "/images/loginEmailBg.jpg",
};

export default function AuthImage({ step = "signin", activeCard }) {
  const currentStep = step || activeCard || "signin";
  const src = STEP_IMAGES[currentStep] ?? STEP_IMAGES.signin;

  return (
    <div className="relative hidden h-screen w-1/2 overflow-hidden bg-[#010108] md:block">
      <img
        key={src}
        src={src}
        alt=""
        onError={(e) => {
          e.currentTarget.style.visibility = "hidden";
        }}
        className="h-full w-full object-cover brightness-[0.6]"
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_55%,#010108_100%)]" />
    </div>
  );
}
