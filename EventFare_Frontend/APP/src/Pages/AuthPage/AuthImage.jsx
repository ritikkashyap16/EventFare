const STEP_IMAGES = {
  signin: "/images/loginpageBg.jpg", // man in the theatre
  otp: "/images/loginOtpBg.jpg", // confetti crowd
  signup: "/images/loginEmailBg.jpg", // comedian on stage
};

export default function AuthImage({ step = "signin" }) {
  const src = STEP_IMAGES[step] ?? STEP_IMAGES.signin;

  return (
    <div className="relative hidden h-screen w-1/2 overflow-hidden bg-[#010108] md:block">
      <img
        key={src}
        src={src}
        alt=""
        onError={(e) => {
          e.currentTarget.style.visibility = "hidden"; // missing file: show the dark panel
        }}
        className="h-full w-full object-cover brightness-[0.6]"
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_55%,#010108_100%)]" />
    </div>
  );
}