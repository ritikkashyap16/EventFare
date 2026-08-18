// src/Auth/AuthImage.jsx

export default function AuthImage() {
  return (
    <div className="hidden md:block relative w-1/2 h-screen overflow-hidden">

      <img
        src="/images/loginpageBg.jpg"
        alt="EventsFare"
        className="w-full h-full object-cover"
      />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/30 to-black"></div>

    </div>
  );
}