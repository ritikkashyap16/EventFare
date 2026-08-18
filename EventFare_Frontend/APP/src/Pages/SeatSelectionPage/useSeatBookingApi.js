import axios from "axios";

const DUMMY_API_URL = "https://jsonplaceholder.typicode.com/posts";
const LOCAL_FALLBACK_KEY = "seatBookingSubmissionFallback";

function saveBookingFallback(payload) {
  if (typeof window === "undefined") return;

  try {
    const existing = JSON.parse(window.localStorage.getItem(LOCAL_FALLBACK_KEY) || "[]");
    const next = [...existing, payload];
    window.localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(next));
  } catch (error) {
    console.error("Failed to save seat booking fallback payload:", error);
  }
}

export async function submitSeatBooking(payload) {
  const requestPayload = {
    ...payload,
    submittedAt: new Date().toISOString(),
  };

  try {
    const response = await axios.post(DUMMY_API_URL, requestPayload, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Seat booking submission failed:", error);
    saveBookingFallback(requestPayload);

    return {
      success: false,
      error,
      fallbackData: requestPayload,
    };
  }
}
