import bg from "../../assets/SeatSelectionPagebg.png"
import Dummyposter from "../../assets/Dummyposter2.jpg"
const LOCAL_FALLBACK_KEY = "seat_booking_fallback";
const LOCAL_FOOD_FALLBACK_KEY = "booking_fallback";
const LOCAL_SHOW_KEY = "show_selection";

export function saveShowSelection(payload) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(LOCAL_SHOW_KEY, JSON.stringify(payload));
}

export function getShowSelection(contentSlug) {
  if (typeof window === "undefined") return null;

  try {
    const selection = JSON.parse(window.localStorage.getItem(LOCAL_SHOW_KEY) || "null");
    if (!selection || !contentSlug || selection.contentSlug === contentSlug || selection.eventId === contentSlug) {
      return selection;
    }

    return null;
  } catch (error) {
    console.error("Failed to get show selection:", error);
    return null;
  }
}

export function recordBookingTransition(step, payload) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(
      `booking_transition_${step}`,
      JSON.stringify({ step, payload, recordedAt: new Date().toISOString() })
    );
  }

  console.info(`Booking transition: ${step}`, payload);
  return payload;
}

export function saveBookingFallback(payload) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify([payload]));
}

export function getBookingFallback(contentSlug) {
  if (typeof window === "undefined") return null;

  try {
    const existing = JSON.parse(
      window.localStorage.getItem(LOCAL_FALLBACK_KEY) || "[]"
    );

    const storedBooking = existing.find((booking) => {
      if (!contentSlug) return true;
      return booking.eventId === contentSlug || booking.contentSlug === contentSlug;
    }) || null;
    const dummyBooking = {
      eventId: "evt-001",
      eventName: "HOW TO TRAIN YOUR DRAGON",
      name: "HOW TO TRAIN YOUR DRAGON",
      image: Dummyposter,
      poster2: Dummyposter,
      selectedSeats: [],
      selectedDate: "2026-08-15",
      date: "2026-08-15",
      time: "7:30 PM",
      duration: "2h 14m",
      ageRating: "PG",
      ticketPrices: {
        adult: 12.5,
        child: 8,
        senior: 9,
      },
      normalRating: {
        average: 8.5,
        count: 2840
      },
      event_venue_name: "IMAX Cinema - Downtown",
      event_venue_location_address: "123 Entertainment Ave, Downtown City",
      ticketCounts: { adult: 0, child: 0, senior: 0 },
      totalTickets: 0,
      totalAmount: 0,
      submittedAt: new Date().toISOString(),
    };

    return { ...dummyBooking, ...(getShowSelection(contentSlug) || {}), ...(storedBooking || {}) };
  } catch (error) {
    console.error("Failed to get seat booking fallback payload:", error);
    return [];
  }
}


// ==================== FOOD BOOKING ====================

export function saveFoodFallback(payload, contentSlug) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      LOCAL_FOOD_FALLBACK_KEY,
      JSON.stringify({ contentSlug, items: payload })
    );
  } catch (error) {
    console.error(
      "Failed to save food booking fallback payload:",
      error
    );
  }
}


export function getFoodFallback(contentSlug) {
  if (typeof window === "undefined") return [];

  try {
    const stored = JSON.parse(
      window.localStorage.getItem(LOCAL_FOOD_FALLBACK_KEY) || "[]"
    );

    if (Array.isArray(stored)) return [];
    if (!stored || !contentSlug || stored.contentSlug === contentSlug) return stored?.items || [];
    return [];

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
