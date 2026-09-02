import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useHomePage } from "./HomePageContext";

const SpecialEventsSection = () => {
  const { homeData } = useHomePage();
  const navigate = useNavigate();

  const specialEvents = homeData?.specialOffers?.items ?? [];

  if (!specialEvents.length) return null;

  return (
    <section className="w-full min-h-screen bg-black text-white px-[3.6vw] pt-[4vh] pb-[8vh] mt-5">

      {/* HEADER */}
      <div className="flex flex-col items-center text-center">

        <h2 className="w-[45vw] text-[1.75vw] leading-[1.15] font-semibold uppercase tracking-[-0.04em]">
          NOW SHOWING WITH FESTIVALS,
          <br />
          SCREENINGS AND SPECIAL OFFERS
        </h2>

        <p className="mt-[1.8vh] w-[38vw] text-[0.65vw] leading-[1.5] font-medium text-white/80">
          Unique Film Events And Limited-Time Offers — Don’t Miss What’s Coming
          <br />
          Next.
        </p>

      </div>

      {/* CARDS */}
      <div className="mt-[5vh] flex justify-center gap-[3vw] m-auto">

        {specialEvents.slice(0, 2).map((event) => (

          <div
            key={event.id}
            className="relative h-[23vw] w-[35vw] min-h-[280px] max-h-[360px] overflow-hidden rounded-[0.5vw] border border-white/10 bg-zinc-900"
          >

            {/* IMAGE */}
            <img
              src={event.imageUrl}
              alt={event.title}
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* DARK GRADIENT */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-black/10" />

            {/* BADGE */}
            {event.badge && (
              <div className="absolute left-[1vw] top-[1vw]">

                <span className="rounded-[0.25vw] bg-red-600 px-[0.6vw] py-[0.3vw] text-[0.55vw] font-bold text-black">
                  {event.badge}
                </span>

              </div>
            )}

            {/* BOTTOM CONTENT */}
            <div className="absolute bottom-[1vw] left-[1vw] right-[1vw]">

              <div className="flex items-end justify-between gap-[1vw]">

                {/* TITLE + SUBTITLE */}
                <div className="min-w-0">

                  <h3 className="text-[1.55vw] leading-[1.1] font-semibold tracking-[-0.04em]">
                    {event.title}
                  </h3>

                  {event.subtitle && (
                    <p className="mt-[0.6vw] text-[0.65vw] font-medium text-white/60">
                      {event.subtitle}
                    </p>
                  )}

                </div>

                {/* LEARN MORE */}
                <button
                  onClick={() => navigate(event.path)}
                  className="flex shrink-0 items-center gap-[0.5vw] rounded-[0.2vw] bg-red-600 px-[0.7vw] py-[0.55vw] text-[0.55vw] font-semibold text-black transition hover:bg-red-500"
                >
                  {event.buttonText || "Learn More"}

                  <ArrowRight
                    size="0.8vw"
                    strokeWidth={2.5}
                  />
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default SpecialEventsSection;
