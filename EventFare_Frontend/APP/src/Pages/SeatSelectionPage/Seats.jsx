import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { SeatBookingContext } from "./SeatBookingProvider.jsx";
import PricesCard from "./Prices.jsx";
import SmallSeatCard from "./SeatCapacityNormalCard.jsx";
import LargeSeatCard from "./MaxSeatsLayout.jsx";
import { addSeatSelectionCartItem } from "./useLocalStorageManager.js";
import { submitSeatBooking } from "./useSeatBookingApi.js";
import { recordBookingTransition, saveBookingFallback } from "../FoodDrinksPage/BookingData.js";

const Seats = () => {
  const { bookingData, EventId, selectedShow } = useContext(SeatBookingContext);
  const navigate = useNavigate();
  const { movieSlug, eventSlug } = useParams();
  const routeSlug = movieSlug ?? eventSlug;
  const contextSlug = EventId && EventId !== "undefined" ? EventId : null;
  const contentSlug = routeSlug && routeSlug !== "undefined" ? routeSlug : contextSlug;
  const contentPath = eventSlug ? `/event/${contentSlug}` : `/movie/${contentSlug}`;

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [isLargeView, setIsLargeView] = useState(false);

  if (!bookingData) return null;

  const totalRows = bookingData.seats?.length || 0;

  const maxSeatsInRow = Math.max(
    ...(bookingData.seats || []).map(
      (row) => row.seats?.length || 0
    ),
    0
  );

  const isLargeSeatLayout =
    maxSeatsInRow > 20 || totalRows > 20;

  const toggleSeat = (seatNo) => {
    setSelectedSeats((prev) =>
      prev.includes(seatNo)
        ? prev.filter((seat) => seat !== seatNo)
        : [...prev, seatNo]
    );
  };

  const getSeatClass = (status, isSelected) => {
    if (isSelected) {
      return "text-[#FFFF00] fill-[#FFFF00]";
    }

    switch (status) {
      case "reserved":
        return "text-[#4B4B00] fill-[#4B4B00]";

      case "unavailable":
        return "text-[#414254] fill-[#414254]";

      case "available":
      default:
        return "text-[#FFFFF0] fill-[#FFFFF0]";
    }
  };

  const handleAddToCart = async (data) => {
    const cartItem = {
      eventId: bookingData.id,
      eventName: bookingData.name,
      name: bookingData.name,
      image: bookingData.poster1,
      poster2: bookingData.poster2,
      duration: bookingData.duration,
      ageRating: bookingData.ageRating,
      normalRating: bookingData.normalRating,
      imdbRating: bookingData.imdbRating,
      event_venue_name: bookingData.event_venue_name,
      event_venue_location_address: bookingData.event_venue_location_address,
      ticketPrices: bookingData.ticketPrices,
      selectedSeats,

      selectedDate: selectedShow?.date?.dateISO || bookingData.date || null,
      selectedTime: selectedShow?.time || bookingData.time || null,

      ticketCounts: {
        adult: data.adult,
        child: data.child,
        senior: data.senior,
      },

      totalTickets: data.totalTickets,
      totalAmount: data.totalAmount,
      addedAt: new Date().toISOString(),
    };

    addSeatSelectionCartItem(cartItem);
    saveBookingFallback(cartItem);

    const bookingPayload = {
      eventId: bookingData.id,
      eventName: bookingData.name,
      name: bookingData.name,
      image: bookingData.poster1,
      poster2: bookingData.poster2,
      duration: bookingData.duration,
      ageRating: bookingData.ageRating,
      normalRating: bookingData.normalRating,
      imdbRating: bookingData.imdbRating,
      event_venue_name: bookingData.event_venue_name,
      event_venue_location_address: bookingData.event_venue_location_address,
      ticketPrices: bookingData.ticketPrices,
      selectedSeats,

      selectedDate: selectedShow?.date?.dateISO || bookingData.date || null,
      selectedTime: selectedShow?.time || bookingData.time || null,

      ticketCounts: {
        adult: data.adult,
        child: data.child,
        senior: data.senior,
      },

      totalTickets: data.totalTickets,
      totalAmount: data.totalAmount,
    };

    recordBookingTransition("seat-selection", bookingPayload);
    void submitSeatBooking(bookingPayload);

    const seatSlug = selectedSeats.length > 0 ? selectedSeats.join("-").toLowerCase() : "none";
    if (!contentSlug) {
      navigate("/home");
      return;
    }
    navigate(`${contentPath}/seat/${seatSlug}/food-and-drinks`);
  };

  if (isLargeSeatLayout && isLargeView) {
      return (
    <div className="w-full flex flex-col xl:flex-row items-start justify-between gap-10">
      <div className="flex-1 min-w-0 flex justify-center">
        <SmallSeatCard
          bookingData={bookingData}
          selectedSeats={selectedSeats}
          toggleSeat={toggleSeat}
          getSeatClass={getSeatClass}
        />
      </div>

      <div className="w-full xl:w-[245px] shrink-0 pt-[100px]">
        <PricesCard
          selectedSeatsCount={selectedSeats.length}
          ticketPrices={bookingData.ticketPrices}
          selectedSeats={selectedSeats}
          onAddToCart={handleAddToCart}
          onCancel={() => setSelectedSeats([])}
        />
      </div>
    </div>
  );
}

  if (isLargeSeatLayout) {
    return (
      <div className="w-full flex items-center justify-center relative z-10 mt-[10vh]">

        <div className="w-[30vw] h-[55vh] p-[3vh] rounded-[12px] bg-[#17171F] border border-[#343442] flex flex-col items-center justify-center gap-[2vh]">

          <div className="text-white text-[1vw] font-bold">
            Large Seat Layout
          </div>

          <div className="text-[#aaaabc] text-[0.75vw]">
            {totalRows} rows × {maxSeatsInRow} seats
          </div>

          <button
            type="button"
            onClick={() => setIsLargeView(true)}
            className="px-[2vw] py-[1.2vh] rounded-[6px] bg-[#FFFF00] text-black font-bold text-[0.8vw] hover:scale-105 transition-all"
          >
            Open Seats
          </button>

        </div>

      </div>
    );
  }

  return (
    <div className="w-full flex flex-row items-start justify-center gap-[5vw] relative bottom-[4.5vh]">

      <div className="flex flex-col items-center">

        <SmallSeatCard
          bookingData={bookingData}
          selectedSeats={selectedSeats}
          toggleSeat={toggleSeat}
          getSeatClass={getSeatClass}
        />

      </div>

      <div className="w-[30%] flex justify-center items-start pt-[5vh]">

        <PricesCard
          selectedSeatsCount={selectedSeats.length}
          ticketPrices={bookingData.ticketPrices}
          selectedSeats={selectedSeats}
          onAddToCart={handleAddToCart}
          onCancel={() => setSelectedSeats([])}
        />

      </div>

    </div>
  );
};

export default Seats;
