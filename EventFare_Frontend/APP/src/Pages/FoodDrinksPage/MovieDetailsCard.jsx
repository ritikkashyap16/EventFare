import { useContext } from "react";
import { BookingContext } from "./FoodDrinksProvider.jsx";
import { Star, CalendarDays, Clock } from "lucide-react";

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
    selectedSeats = []
  } = bookingData;

  return (

    <div className="w-[28vw] bg-transparent p-6  border-white/10  relative bottom-[33vh] ml-4 ">

      {/* ================= HEADER ================= */}

      <h1 className="font-semibold text-2xl mb-2">{name}</h1>

      <div className="flex items-center gap-5 text-m text-gray-300 font-bold mb-5">

        <span>{duration}</span>

        <span>|</span>

        <span>{ageRating}</span>

        <span>|</span>

        <div className="flex items-center gap-1">

          <Star
            size={16}
            fill="gold"
            className="text-yellow-400"
          />

          <span>{normalRating?.average}</span>

        </div>

      </div>


      {/* ================= POSTER ================= */}

      <div className="h-[65vh] rounded-sm overflow-hidden bg-black mt-4">

        <img
          src={poster2 || "/images/default-poster.jpg"}
          alt={name}
          className="w-full h-full object-cover"
        />

      </div>


      {/* ================= VENUE ================= */}

      <div className="mt-5 px-[1.5vw]">

        <h2 className="font-semibold text-lg">
          {event_venue_name}
        </h2>

        <p className="text-blue-300 text-sm mt-1 ">
          {event_venue_location_address}
        </p>

      </div>


      {/* ================= DATE + TIME ================= */}

      <div className="mt-6 px-[1.5vw] flex justify-between">

        {/* DATE */}

        <div>

          <div className="flex items-center gap-2 mb-2">

            <CalendarDays
              size={18}
              className="text-gray-300"
            />

            <span className="font-semibold text-m">
              Date
            </span>

          </div>

          <div className="border border-white/20 rounded-lg px-5 py-2">

            <span className="text-m text-gray-300 font-bold">
              {date}
            </span>

          </div>

        </div>


        {/* TIME */}

        <div>

          <div className="flex items-center gap-2 mb-2">

            <Clock
              size={18}
              className="text-gray-300"
            />

            <span className="font-semibold text-m">
              Time
            </span>

          </div>

          <div className="border border-white/20 rounded-lg px-5 py-2">

            <span className="text-m text-gray-300 font-bold">
              {time}
            </span>

          </div>

        </div>

      </div>


      {/* ================= SELECTED SEATS ================= */}

      <div className="mt-6 px-[1.5vw]">

        <h3 className="font-semibold mb-3">
          Selected Seats
        </h3>

        <div className="flex flex-wrap gap-2">

          {selectedSeats.map((seat, index) => (

            <div
              key={index}
              className="border border-white/20 rounded-md px-3 py-2 text-sm font-bold text-gray-300"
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
