import bg from "../../assets/SeatSelectionPagebg.png"
import Dummyposter from "../../assets/Dummyposter2.jpg"
const LOCAL_FALLBACK_KEY = "seat_booking_fallback";
const LOCAL_FOOD_FALLBACK_KEY = "booking_fallback";
export function getBookingFallback() {
  if (typeof window === "undefined") return null;

  try {
    const existing = JSON.parse(
      window.localStorage.getItem(LOCAL_FALLBACK_KEY) || "[]"
    );

    if (existing && existing.length > 0) {
      return existing[0]; // Return first booking as object, not array
    }

    // Dummy booking payload if nothing is stored
    const dummyBooking = {
      eventId: "evt-001",
      eventName: "HOW TO TRAIN YOUR DRAGON",
      name: "HOW TO TRAIN YOUR DRAGON",
      image: Dummyposter,
      poster2: Dummyposter,
      selectedSeats: ["A1", "A2", "B1"],
      selectedDate: "2026-08-15",
      date: "2026-08-15",
      time: "7:30 PM",
      duration: "2h 14m",
      ageRating: "PG",
      normalRating: {
        average: 8.5,
        count: 2840
      },
      event_venue_name: "IMAX Cinema - Downtown",
      event_venue_location_address: "123 Entertainment Ave, Downtown City",
      ticketCounts: {
        adult: 2,
        child: 1,
        senior: 0,
      },
      totalTickets: 3,
      totalAmount: 1200,
      submittedAt: new Date().toISOString(),
    };

    return dummyBooking;
  } catch (error) {
    console.error("Failed to get seat booking fallback payload:", error);
    return [];
  }
}


// ==================== FOOD BOOKING ====================

export function saveFoodFallback(payload) {
  if (typeof window === "undefined") return;

  try {
    const existing = JSON.parse(
      window.localStorage.getItem(LOCAL_FOOD_FALLBACK_KEY) || "[]"
    );

    const next = [...existing, payload];

    window.localStorage.setItem(
      LOCAL_FOOD_FALLBACK_KEY,
      JSON.stringify(next)
    );
  } catch (error) {
    console.error(
      "Failed to save food booking fallback payload:",
      error
    );
  }
}


export function getFoodFallback() {
  if (typeof window === "undefined") return [];

  try {
    const existing = JSON.parse(
      window.localStorage.getItem(LOCAL_FOOD_FALLBACK_KEY) || "[]"
    );

    return existing;

  } catch (error) {
    console.error(
      "Failed to get food booking fallback payload:",
      error
    );

    return [];
  }
}
export function getPosterLinks() {
  if (typeof window === "undefined") return { bookingData: { poster1: bg, poster2: null, name: null } };
  
  try {
    const stored = window.localStorage.getItem("Poster_links");
    const bookingData = stored ? JSON.parse(stored) : { poster1: bg, poster2: null, name: null };
    return { bookingData };
  } catch (error) {
    console.error("Failed to parse poster links:", error);
    return { bookingData: { poster1: bg, poster2: null, name: null } };
  }
}
