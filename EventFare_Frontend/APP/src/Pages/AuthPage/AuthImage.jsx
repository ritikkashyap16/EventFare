export default function AuthImage({ activeCard = "signin" }) {
  const imgSrc = activeCard === "otp" ? "/images/otpConcertBg.png" : "/images/loginpageBg.jpg";

  return (
    <div className="hidden md:block relative w-1/2 h-screen overflow-hidden">
      <img
        src={imgSrc}
        alt="EventsFare"
        className="w-full h-full object-cover transition-opacity duration-300"
      />
      {/* Dark gradient overlay blending into black on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/40 to-black"></div>
    </div>
  );
}