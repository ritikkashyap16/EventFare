import { Link } from "react-router-dom";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1800&q=85";

const FreeTrialBanner = ({
  title = "Start your free trial today!",
  description = "This is a clear and concise call to action that encourages users to sign up for a free trial of StreamVibe.",
  buttonLabel = "Start a Free Trial",
  to = "/subscription",
  backgroundImage = DEFAULT_IMAGE,
}) => (
  <section className="w-full bg-black px-6 py-10 md:px-[8vw]">
    <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-xl border border-white/10 bg-[#160707] shadow-[0_0_35px_rgba(0,0,0,0.35)]">
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/20"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-red-950/30" />

      <div className="relative z-10 flex flex-col gap-8 px-8 py-12 md:flex-row md:items-center md:justify-between md:px-14 md:py-16">
        <div className="max-w-xl">
          <h2 className="text-[clamp(1.75rem,3vw,3.25rem)] font-bold leading-tight tracking-tight text-white">
            {title}
          </h2>
          <p className="mt-4 text-[clamp(0.85rem,1vw,1.15rem)] leading-relaxed text-white/60">
            {description}
          </p>
        </div>

        <Link
          to={to}
          className="shrink-0 self-start rounded-lg bg-gradient-to-b from-[#f0c35a] to-[#c89a2e] px-6 py-3 text-[clamp(0.9rem,1.1vw,1.2rem)] font-semibold text-black no-underline transition duration-300 hover:scale-[1.03] hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:self-center"
        >
          {buttonLabel}
        </Link>
      </div>
    </div>
  </section>
);

export default FreeTrialBanner;