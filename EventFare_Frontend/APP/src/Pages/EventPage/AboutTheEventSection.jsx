import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { EventContext } from "./EventPageProvider.jsx";
import {
  ConfirmationNumberOutlinedIcon,
  FavoriteBorderIcon,
} from "./EventIcons.js";
import { recordBookingTransition } from "../FoodDrinksPage/BookingData.js";
export default function AboutEvent() {
  const { eventData } = useContext(EventContext);
  const navigate = useNavigate();
  const { movieSlug, eventSlug } = useParams();
  const contentSlug = movieSlug ?? eventSlug;
  const contentPath = eventSlug ? `/event/${contentSlug}` : `/movie/${contentSlug}`;
  const castMembers = eventData?.cast?.flat?.() ?? [];

  if (!eventData) return null;

  return (
    <section className="w-[97.5%]  bg-black text-white py-[4vh] px-[6vw] ml-[0.5vw] ">

      {/* Top Section */}
      <div className="w-full flex justify-between items-center">

        {/* About + Description */}
        <div className="w-[70%]">

          <h2 className="text-[2vw] font-semibold mb-[1vh] font-manrope">
            About the Event
          </h2>

          <p className="text-[1vw] text-gray-300 leading-relaxed font-manrope">
            {eventData.description}
          </p>

        </div>


        {/* Buttons */}
        <div className="w-[30%] flex flex-col items-end gap-[2vh] pt-[2vh]">

          <button
  className="w-[15vw] py-[1.5vh] rounded-l bg-red-600 text-black font-semibold flex items-center justify-center gap-2"
  onClick={() => {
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
  }}
>
  <ConfirmationNumberOutlinedIcon fontSize="small" />
  <span>Get Tickets</span>
</button>

<button
  className="w-[15vw] py-[1.5vh] rounded-l border border-white font-semibold flex items-center justify-center gap-2"
  onClick={() => console.log("Add Favorite")}
>
  <FavoriteBorderIcon fontSize="small" />
  <span>Add Favorite</span>
</button>

        </div>

      </div>


      {/* Director + Writers */}
      <div className="flex gap-[5vw] mt-[5vh]">

        <div className="w-[20%]">
          <h2 className="text-[1vw] ">
            Director
          </h2>

          <p className="text-[1vw] mt-[1vh]  text-gray-400">
            {eventData.director.name}
          </p>
        </div>


        <div className="w-[30%]">
          <h3 className="text-[1vw] text-gray-400">
            Writers
          </h3>

          <p className="text-[1.2vw] mt-[1vh]">
            {eventData.writers
              .map((writer) => writer.name)
              .join(", ")}
          </p>
        </div>

      </div>


      {/* Cast Section */}
      <div className="mt-[4vh]">

        <div className="flex gap-[2vw] overflow-x-auto pb-[2vh] scrollbar ">

          {castMembers.map((actor, index) => (
            <div
              key={actor?.id ?? actor?.name ?? index}
              className="flex-shrink-0 w-[12vw]"
            >

              <img
                src={actor.image}
                alt={actor.name}
                className="w-full h-[35vh] object-cover rounded-[4px]"
              />

              <h3 className="mt-[1vh] text-[0.8vw]  text-gray-400">
                {actor.name}
              </h3>

              <p className="text-[1vw] font-semibold">
                {actor.role}
              </p>

            </div>
          ))}

        </div>

      </div>


    </section>
  );
}
