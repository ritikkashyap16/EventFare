import bg from "../../assets/SeatSelectionPagebg.png"
import Dummyposter from "../../assets/Dummyposter2.jpg"
import { getBookingFallback, getFoodFallback } from "../FoodDrinksPage/BookingData.js";

export const getTicketSuccessfulPageData = (movieSlug, eventSlug) => {
  const contentSlug = movieSlug ?? eventSlug;
  const booking = getBookingFallback(contentSlug) || {};
  const foodItems = getFoodFallback(contentSlug);
  const title = booking.eventName || movieSlug || eventSlug || "Booking";

  return {
    paymentStatus: "Successful",
    image1: booking.image || bg,
    orderId: booking.eventId || "EVF-BOOKING",
    image2: booking.poster2 || Dummyposter,
    qrCode: bg,
    transaction: {
      movie: {
        title,
        date: booking.selectedDate || booking.date,
        time: booking.selectedTime || booking.time,
        seats: booking.selectedSeats || [],
        ticketType: {
          adults: booking.ticketCounts?.adult || 0,
          senior: booking.ticketCounts?.senior || 0,
          child: booking.ticketCounts?.child || 0,
          priceUSD: booking.totalAmount || 0,
        },
      },
      foodAndDrinks: foodItems.map((item) => ({ item: item.name, quantity: item.count || item.quantity || 0 })),
      foodTotalUSD: foodItems.reduce((total, item) => total + (Number.parseFloat(item.price) || 0) * (item.count || item.quantity || 0), 0),
      orderTotalUSD: booking.totalAmount || 0,
    },
    customer: {},
    actions: { downloadTicket: true, shareTicket: true },
  };
};


export function getFoodItems(eventState, setBookingState) {
  // Dummy food data - no API endpoints available
  const dummyFoodData = {
    "paymentStatus": "Successful",
    "image1": bg,
    "orderId":"nnnnn",
    "image2": Dummyposter,
    "qrCode":bg,
    "transaction": {
      "movie": {
        "title": "F1 The Movie",
        "date": "2025-07-08",
        "time": "10:30 AM",
        "seats": ["B6", "B7", "B8", "B9"],
        "ticketType": {
          "adults": 2,
          "senior": 1,
          "child": 1,
          "priceUSD": 67.51
        }
      },
      "foodAndDrinks": [
        { "item": "Popcorn", "quantity": 2 },
        { "item": "Coca", "quantity": 4 }
      ],
      "foodTotalUSD": 22.35,
      "orderTotalUSD": 90.11
    },
    "customer": {
      "name": "sujal",
      "contactNumber": "7132158779",
      "email": "sujal@gmail.com"
    },
    "actions": {
      "downloadTicket": true,
      "shareTicket": true
    },
    "footerMessage": "Thank you for choosing SmallFare to purchase your tickets. We appreciate your trust in us."
  }

  // Update state with loaded food items
  if (setBookingState) {
    setBookingState(dummyFoodData)
  };

  return dummyFoodData;
}


