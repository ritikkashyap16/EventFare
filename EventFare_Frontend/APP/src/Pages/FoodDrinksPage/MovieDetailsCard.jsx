import { useContext } from "react";
import { BookingContext } from "./FoodDrinksProvider.jsx";
import { Star, CalendarDays, Clock, Sofa } from "lucide-react";

const formatDate = (value) => {
  if (!value) return "";
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value);
  if (isNaN(d)) return value;
  const weekday = d.toLocaleDateString("en-US", { weekday: "long" });
  const month = d.toLocaleDateString("en-US", { month: "long" });
  return `${weekday}, ${d.getDate()} ${month}`.toUpperCase();
};

const MovieLeftCard = () => {
  const { bookingState } = useContext(BookingContext);
  const bookingData = bookingState?.bookingData;

  if (!bookingData) return null;

  const {
    name,
    duration,
    ageRating,
    normalRating,
    event_venue_name,
    event_venue_location_address,
    poster2,
    date,
    time,
    selectedSeats = [],
  } = bookingData;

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
          src={poster2 || "/images/default-poster.jpg"}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-5">
        <h2 className="text-base font-medium">{event_venue_name}</h2>
        <p className="mt-1 text-xs font-medium text-[#FFFF00]">{event_venue_location_address}</p>
      </div>

      <div className="mt-8 flex gap-10">
        <div>
          <div className="flex items-center gap-2 mb-2 text-sm font-medium">
            <CalendarDays size={16} />
            <span>Date</span>
          </div>
          <div className="h-[32px] px-2 flex items-center border border-white/40 rounded-[4px] text-xs">
            {formatDate(date)}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2 text-sm font-medium">
            <Clock size={16} />
            <span>Time</span>
          </div>
          <div className="h-[32px] px-2 flex items-center border border-white/40 rounded-[4px] text-xs">
            {time}
          </div>
        </div>
      </div>
      
      <div className="mt-5">
        <div className="flex items-center gap-2 mb-2 text-sm font-medium">
          <Sofa size={16} />
          <span>Selected Seats</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {selectedSeats.map((seat) => (
            <div
              key={seat}
              className="h-[32px] min-w-[34px] px-2 flex items-center justify-center border border-white/40 rounded-[4px] text-xs"
            >
              {seat}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieLeftCard;