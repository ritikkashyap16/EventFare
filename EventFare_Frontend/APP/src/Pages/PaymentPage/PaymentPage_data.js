import { getBookingFallback, getFoodFallback } from "../FoodDrinksPage/BookingData.js";

export const getPaymentPageData = (movieSlug, eventSlug, seatSlug) => {
  const contentSlug = movieSlug ?? eventSlug;
  const booking = getBookingFallback(contentSlug) || {};
  const selectedSeats = booking.selectedSeats || (seatSlug && seatSlug !== "none" ? seatSlug.split("-").map((seat) => seat.toUpperCase()) : []);

  return {
    contentSlug: contentSlug ?? booking.eventId,
    contentType: eventSlug ? "event" : "movie",
    seatSlug,
    booking: {
      ...booking,
      selectedSeats,
      ticketCounts: booking.ticketCounts || { adult: 0, senior: 0, child: 0 },
    },
    foodItems: getFoodFallback(contentSlug),
  };
};