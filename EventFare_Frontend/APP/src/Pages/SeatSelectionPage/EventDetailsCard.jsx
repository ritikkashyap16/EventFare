import { useContext, useRef } from "react";
import { SeatBookingContext } from "./SeatBookingProvider.jsx";
import { Star, ChevronRight } from "lucide-react";

const MovieLeftCard = () => {
  const { bookingData, selectedShow } = useContext(SeatBookingContext);
  const dateScrollRef = useRef(null);

  if (!bookingData) return null;

  const {
    name,
    duration,
    ageRating,
    normalRating,
    event_venue_name,
    event_venue_location_address,
    availableDates,
  } = bookingData;

  const selectedDate =
    selectedShow?.date ||
    availableDates?.find((item) => item.dateISO === bookingData.selectedDate) ||
    availableDates?.[0];
  const selectedTime = selectedShow?.time || bookingData.selectedTime || bookingData.time;

  const getDayDetails = (dateISO) => {
    const date = new Date(dateISO);
    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
      number: String(date.getDate()).padStart(2, "0"),
    };
  };

  return (
    <div className="w-[296px] shrink-0 relative bottom-[33vh] text-white">
   
      <h1 className="text-[32px] font-bold leading-none">{name}</h1>

      <div className="mt-3 flex items-center gap-3 text-[15px]">
        <span>{duration}</span>
        <span className="h-5 w-[2px] bg-white" />
        <span>{ageRating}</span>
        <span className="h-5 w-[2px] bg-white" />
        <div className="flex items-center gap-1">
          <Star size={16} fill="#FFD400" className="text-[#FFD400]" />
          <span>{normalRating?.average}</span>
        </div>
      </div>

      <div className="mt-5 w-full h-[395px] overflow-hidden bg-black">
        <img
          src={bookingData?.poster2 || "/images/default-poster.jpg"}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-5">
        <h2 className="text-base font-medium">{event_venue_name}</h2>
        <p className="mt-1 text-xs font-medium text-[#FFFF00]">{event_venue_location_address}</p>
      </div>

      <div className="mt-9 flex items-end gap-1">
        <div
          ref={dateScrollRef}
          className="flex flex-nowrap gap-[6px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {availableDates.map((item) => {
            const { day, number } = getDayDetails(item.dateISO);
            const active = selectedDate?.dateISO === item.dateISO;

            return (
              <div key={item.dateISO} className="flex flex-col items-center gap-2 shrink-0 w-[32px]">
                <span className={`text-[11px] font-medium ${active ? "text-[#FFFF00]" : "text-white"}`}>
                  {day}
                </span>
                <button
                  type="button"
                  disabled
                  className={`w-[32px] h-[32px] rounded-[4px] border text-[11px] ${
                    active ? "border-[#FFFF00] text-[#FFFF00]" : "border-white/30 text-white"
                  }`}
                >
                  {number}
                </button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => dateScrollRef.current?.scrollBy({ left: 100, behavior: "smooth" })}
          className="w-[20px] h-[32px] shrink-0 flex items-center justify-center rounded-[4px] border border-white/30 text-white"
        >
          <ChevronRight size={14} />
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {selectedDate?.showtimes?.map((time) => {
          const active = selectedTime === time;

          return (
            <button
              key={time}
              type="button"
              disabled
              className={`h-[32px] px-2 rounded-[4px] border text-xs ${
                active ? "border-[#FFFF00] text-[#FFFF00]" : "border-white/30 text-white"
              }`}
            >
              {time}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MovieLeftCard;