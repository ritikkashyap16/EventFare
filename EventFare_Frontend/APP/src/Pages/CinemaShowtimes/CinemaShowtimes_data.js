import { getEventPageData } from "../EventPage/EventPage_data.js";

export const SHOW_DATES = [
  { key: "today", value: "2026-08-15", day: "TODAY", label: "AUG 15" },
  { key: "tomorrow", value: "2026-08-16", day: "TOMORROW", label: "AUG 16" },
  { key: "thu10", value: "2026-08-17", day: "MON", label: "AUG 17" },
  { key: "fri11", value: "2026-08-18", day: "TUE", label: "AUG 18" },
  { key: "sat12", value: "2026-08-19", day: "WED", label: "AUG 19" },
  { key: "sun13", value: "2026-08-20", day: "THU", label: "AUG 20" },
  { key: "mon14", value: "2026-08-21", day: "FRI", label: "AUG 21" },
];

export const SHOW_CINEMAS = [
  {
    name: "Regal Gallery Place",
    address: "701 Seventh Street Northwest, Washington, DC",
    distance: "0.20 mi",
    format: "Digital 3D",
    times: ["11:00 AM", "1:30 PM", "4:10 PM", "7:30 PM"],
  },
  {
    name: "Regal Majestic & IMAX",
    address: "900 Ellsworth Drive, Silver Spring, MD 20910",
    distance: "1.5 mi",
    format: "Digital 3D",
    times: ["9:30 AM", "12:00 PM", "3:10 PM", "5:00 PM", "7:20 PM"],
  },
  {
    name: "AMC Hoffman Center 22",
    address: "900 Ellsworth Drive, Silver Spring, MD 20910",
    distance: "3.5 mi",
    format: "Standard",
    times: ["11:50 AM", "2:00 PM", "5:00 PM", "7:30 PM", "9:00 PM"],
  },
  {
    name: "Regal Majestic & IMAX",
    address: "900 Ellsworth Drive, Silver Spring, MD 20910",
    distance: "7 mi",
    format: "Digital 3D",
    times: ["9:30 AM", "12:00 PM", "3:10 PM", "5:00 PM", "7:20 PM"],
  },
];

export const getCinemaShowtimesPageData = (movieSlug, eventSlug) => {
  const eventData = getEventPageData(movieSlug ?? eventSlug);
  return {
    ...eventData,
    cinemas: SHOW_CINEMAS,
    dates: SHOW_DATES,
  };
};
