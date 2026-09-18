import { useContext } from "react";
import { SeatBookingContext } from "./SeatBookingProvider.jsx";
import { Star } from "lucide-react";
const MovieLeftCard = () => {
  const { bookingData, selectedShow } = useContext(SeatBookingContext);
  const selectedDate = selectedShow?.date || bookingData?.availableDates?.find((item) => item.dateISO === bookingData.selectedDate) || bookingData?.availableDates?.[0];
  const selectedTime = selectedShow?.time || bookingData?.selectedTime || bookingData?.time;

  if (!bookingData) return null;

  const {
    name,
    duration,
    ageRating,
    normalRating,
    event_venue_name,
    event_venue_location_address,
    availableDates
  } = bookingData;

  const getDayDetails = (dateISO) => {
    const date = new Date(dateISO);
    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      number: date.getDate()
    };
  };

  return (
    <div className="w-[28vw] bg-transparent p-6  border-white/10  relative bottom-[33vh] ml-4">
      <div className="w-full text-white">
        {/* ================= HEADER ================= */}
        <div className="w-full px-2 py-2">
          <h1 className="font-semibold text-2xl mb-2">{name}</h1>

          <div className="flex items-center gap-5 text-m text-gray-300 font-bold ">
            <span>{duration}</span>
            <span>|</span>
            <span>{ageRating}</span>
            <span>|</span>
            <div className="flex items-center gap-1">
              <Star size={16} fill="gold" className="text-yellow-400" />
              <span>{normalRating.average}</span>
            </div>
          </div>
        </div>

        {/* ================= POSTER ================= */}
       <div className="h-[65vh] rounded-sm overflow-hidden  bg-black mt-4">

  <img
    src={bookingData?.poster2 || "/images/default-poster.jpg"}
    alt={name}
    className="w-full h-full object-cover"
  />

</div>

        {/* ================= VENUE ================= */}
        <div className="mt-5 px-[1.5vw]">
          <h2 className="font-semibold text-lg">{event_venue_name}</h2>
          <p className="text-gray-400 text-sm mt-1">{event_venue_location_address}</p>
        </div>

        {/* ================= DATE ================= */}
        <div className="mt-6 px-[1.5vw]">
          <h3 className="mb-3 font-semibold">Select Date</h3>

          <div className="flex flex-nowrap gap-3 overflow-x-auto">
            {availableDates.map((item) => {
              const { day, number } = getDayDetails(item.dateISO);
              const active = selectedDate?.dateISO === item.dateISO;

              return (
                <div key={item.dateISO} className="flex flex-col items-center shrink-0">
                  <span className="text-gray-400 text-sm">{day}</span>

                  <button
                    type="button"
                    disabled
                    onClick={() => {
                      return null;
                    }}
                    className={`mt-2 w-[55px] h-[45px] rounded-xl border ${active ? "bg-blue-600 border-blue-600" : "border-white/30"}`}
                  >
                    {number}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= SHOWTIME ================= */}
        <div className="mt-6 px-[1.5vw]">
          <h3 className="font-semibold mb-3">Showtimes</h3>

          <div className="grid grid-cols-3 gap-3">
            {selectedDate?.showtimes?.map((time) => {
              const active = selectedTime === time;

              return (
                <button
                  key={time}
                  type="button"
                  disabled
                  className={`h-[42px] rounded-xl border text-sm ${active ? "bg-blue-600 border-blue-600" : "border-white/30"}`}
                >
                  {time}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-gray-400 mt-4">Tap a time to select seats</p>
        </div>
      </div>
    </div>
  );
};

export default MovieLeftCard;
