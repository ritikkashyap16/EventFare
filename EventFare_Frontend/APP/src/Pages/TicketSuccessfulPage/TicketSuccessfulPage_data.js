import bg from "../../assets/SeatSelectionPagebg.png";
import Dummyposter from "../../assets/Dummyposter2.jpg";
import { getBookingFallback, getFoodFallback } from "../FoodDrinksPage/BookingData.js";

const toNumber = (price) => Number.parseFloat(String(price).replace(/[^0-9.]/g, "")) || 0;

const ORDER_ID = "WXM6TZR";

const buildQrUrl = (orderId) =>
  `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=0&data=${encodeURIComponent(orderId)}`;

export const getTicketSuccessfulPageData = (movieSlug, eventSlug) => {
  const contentSlug = movieSlug ?? eventSlug;
  const booking = getBookingFallback(contentSlug) || {};
  const foodItems = getFoodFallback(contentSlug) || [];
  const title = booking.eventName || movieSlug || eventSlug || "Booking";

  const foodTotal = foodItems.reduce(
    (total, item) => total + toNumber(item.price) * (item.count || item.quantity || 0),
    0
  );
  const ticketTotal = booking.totalAmount || 0;
  const orderId = booking.orderId || ORDER_ID;

  return {
    paymentStatus: "Successful",
    image1: booking.image || bg,
    image2: booking.poster2 || Dummyposter,
    orderId,
    qrCode: buildQrUrl(orderId),
    transaction: {
      movie: {
        title,
        duration: booking.duration,
        venueName: booking.event_venue_name,
        venueAddress: booking.event_venue_location_address,
        date: booking.selectedDate || booking.date,
        time: booking.selectedTime || booking.time,
        seats: booking.selectedSeats || [],
        ticketType: {
          adults: booking.ticketCounts?.adult || 0,
          senior: booking.ticketCounts?.senior || 0,
          child: booking.ticketCounts?.child || 0,
          priceUSD: ticketTotal,
        },
      },
      foodAndDrinks: foodItems.map((item) => ({
        item: item.name,
        quantity: item.count || item.quantity || 0,
      })),
      foodTotalUSD: foodTotal,
      orderTotalUSD: ticketTotal + foodTotal,
    },
    customer: {
      name: "Rohan Vashisth",
      contactNumber: "123 456 7890",
      email: "email123@gmail.com",
    },
    actions: { downloadTicket: true, shareTicket: true },
    footerMessage:
      "Thank you for choosing SmallFare to purchase your tickets. We appreciate your trust in us.",
  };
};

export function getFoodItems(eventState, setBookingState) {
  const dummyData = {
    paymentStatus: "Successful",
    image1: bg,
    image2: Dummyposter,
    orderId: ORDER_ID,
    qrCode: buildQrUrl(ORDER_ID),
    transaction: {
      movie: {
        title: "F1 The Movie (2025)",
        duration: "2h 35m",
        venueName: "Regal Gallery Place",
        venueAddress: "701 Seventh Street Northwest, Washington, DC",
        date: "2025-07-08",
        time: "10:30 AM",
        seats: ["B6", "B7", "B8", "B9"],
        ticketType: { adults: 2, senior: 1, child: 1, priceUSD: 67.51 },
      },
      foodAndDrinks: [
        { item: "Popcorn", quantity: 1 },
        { item: "Fanta", quantity: 2 },
      ],
      foodTotalUSD: 22.35,
      orderTotalUSD: 90.11,
    },
    customer: {
      name: "Rohan Vashisth",
      contactNumber: "123 456 7890",
      email: "email123@gmail.com",
    },
    actions: { downloadTicket: true, shareTicket: true },
    footerMessage:
      "Thank you for choosing SmallFare to purchase your tickets. We appreciate your trust in us.",
  };

  if (setBookingState) setBookingState(dummyData);
  return dummyData;
}