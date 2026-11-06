import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { EventContext } from "./EventPageProvider.jsx";
import { ConfirmationNumberOutlinedIcon, FavoriteBorderIcon } from "./EventIcons.js";
import { recordBookingTransition } from "../FoodDrinksPage/BookingData.js";

export default function AboutEvent() {
  const { eventData } = useContext(EventContext);
  const navigate = useNavigate();
  const { movieSlug, eventSlug } = useParams();
  if (!eventData) return null;
  const contentSlug = movieSlug ?? eventSlug;
  const contentPath = eventSlug ? `/event/${contentSlug}` : `/movie/${contentSlug}`;
  const castMembers = eventData.cast?.flat?.() ?? [];

  const getTickets = () => {
    recordBookingTransition("event-details", {
      eventId: eventData.id,
      eventName: eventData.eventName,
      eventType: eventData.eventType,
      genre: eventData.genre,
      language: eventData.language,
      rating: eventData.rating,
      description: eventData.description,
      venue: eventData.venue,
    });
    navigate(`${contentPath}/showtimes`);
  };

  return (
    <section className="bg-[#03040b] py-7 text-white sm:py-9">
      <div className="mx-auto w-[86%] max-w-[1440px]">
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between md:gap-10">
          <div className="min-w-0 md:max-w-[70%]">
            <h2 className="mb-2 text-xl font-semibold sm:text-2xl">About The Event</h2>
            <p className="text-xs leading-relaxed text-[#c4c4ca] sm:text-sm">{eventData.description}</p>
          </div>
          <div className="flex w-full shrink-0 flex-row gap-3 md:w-[220px] md:flex-col">
            <button type="button" onClick={getTickets} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#ba2927] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#d33935] md:flex-none">
              <ConfirmationNumberOutlinedIcon fontSize="small" /> Get Ticket
            </button>
            <button type="button" onClick={() => console.log("Add Favorite")} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border border-[#ba2927] px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10 md:flex-none">
              <FavoriteBorderIcon fontSize="small" /> Add to Favorites
            </button>
          </div>
        </div>

        <div className="mt-6 flex gap-10 sm:mt-8 sm:gap-16">
          <div><h3 className="text-sm font-semibold">Director</h3><p className="mt-1 text-xs text-[#9b9ba4]">{eventData.director?.name ?? "—"}</p></div>
          <div><h3 className="text-sm font-semibold">Writers</h3><p className="mt-1 text-xs text-[#9b9ba4]">{eventData.writers?.map((writer) => writer.name).join(" · ") || "—"}</p></div>
        </div>

        <div className="mt-6 flex gap-3 overflow-x-auto pb-3 sm:gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {castMembers.map((actor, index) => (
            <div key={actor?.id ?? actor?.name ?? index} className="w-[135px] shrink-0 sm:w-[170px] lg:w-[calc((100%-4rem)/5)]">
              <img src={actor.image} alt={actor.name} className="h-[175px] w-full rounded-md object-cover sm:h-[215px] lg:h-[245px]" />
              <p className="mt-2 truncate text-xs text-[#8d8d99]">{actor.name}</p>
              <p className="mt-0.5 truncate text-xs font-semibold text-white sm:text-sm">{actor.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
