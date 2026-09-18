import axios from "axios";
import { useEffect } from "react";
import SeatSelectionPagebg from '../../assets/SeatSelectionPagebg.png' 
import Poster from '../../assets/Dummyposter2.jpg' 
import { getEventPageData } from "../EventPage/EventPage_data.js";
import { getShowSelection } from "../FoodDrinksPage/BookingData.js";

const DummyData = {
  id: "evt-001",

  name: "HOW TO TRAIN YOUR DRAGON",

  poster1:SeatSelectionPagebg,

  poster2:Poster,
  ticketPrices: {
    adult: 12.5,
    child: 8,
    senior: 9
  },
  duration: "2h 15m",

  ageRating: "UA 13+",

  normalRating: {
    average: 4.8,
    totalRatings: 18234
  },

  event_venue_name: "PVR Cinemas - Nexus Mall",

  event_venue_location_address:
    "3rd Floor, Nexus Mall, Kukatpally, Hyderabad, Telangana - 500072",

  date: "2026-08-15",

  time: "7:30 PM",

seats: [
  {
    row: "A",
    seats: [
      ["available", "A1"],
      ["available", "A2"],
      ["reserved", "A3"],
      ["reserved", "A4"],
      ["unavailable", "A5"],
      ["no_seat", null],
      ["available", "A6"],
      ["available", "A7"],
      ["reserved", "A8"],
      ["available", "A9"],
      ["available", "A10"],
    ],
  },
  {
    row: "B",
    seats: [
      ["available", "B1"],
      ["reserved", "B2"],
      ["unavailable", "B3"],
      ["available", "B4"],
      ["available", "B5"],
      ["no_seat", null],
      ["available", "B6"],
      ["available", "B7"],
      ["available", "B8"],
      ["reserved", "B9"],
      ["available", "B10"],
    ],
  },
  {
    row: "C",
    seats: [
      ["available", "C1"],
      ["available", "C2"],
      ["available", "C3"],
      ["available", "C4"],
      ["reserved", "C5"],
      ["no_seat", null],
      ["reserved", "C6"],
      ["unavailable", "C7"],
      ["available", "C8"],
      ["available", "C9"],
      ["reserved", "C10"],
    ],
  },
  {
    row: "D",
    seats: [
      ["reserved", "D1"],
      ["reserved", "D2"],
      ["available", "D3"],
      ["unavailable", "D4"],
      ["available", "D5"],
      ["no_seat", null],
      ["available", "D6"],
      ["reserved", "D7"],
      ["available", "D8"],
      ["available", "D9"],
      ["available", "D10"],
    ],
  },
  {
    row: "E",
    seats: [
      ["available", "E1"],
      ["available", "E2"],
      ["reserved", "E3"],
      ["available", "E4"],
      ["unavailable", "E5"],
      ["no_seat", null],
      ["reserved", "E6"],
      ["reserved", "E7"],
      ["available", "E8"],
      ["available", "E9"],
      ["available", "E10"],
    ],
  },
  {
    row: "F",
    seats: [
      ["available", "F1"],
      ["reserved", "F2"],
      ["available", "F3"],
      ["unavailable", "F4"],
      ["reserved", "F5"],
      ["no_seat", null],
      ["available", "F6"],
      ["available", "F7"],
      ["reserved", "F8"],
      ["available", "F9"],
      ["available", "F10"],
    ],
  },
  {
    row: "G",
    seats: [
      ["available", "G1"],
      ["available", "G2"],
      ["available", "G3"],
      ["reserved", "G4"],
      ["available", "G5"],
      ["no_seat", null],
      ["available", "G6"],
      ["reserved", "G7"],
      ["unavailable", "G8"],
      ["reserved", "G9"],
      ["available", "G10"],
    ],
  },
  {
    row: "H",
    seats: [
      ["reserved", "H1"],
      ["available", "H2"],
      ["available", "H3"],
      ["available", "H4"],
      ["reserved", "H5"],
      ["no_seat", null],
      ["available", "H6"],
      ["unavailable", "H7"],
      ["available", "H8"],
      ["reserved", "H9"],
      ["available", "H10"],
    ],
  },
  {
    row: "I",
    seats: [
      ["available", "I1"],
      ["reserved", "I2"],
      ["available", "I3"],
      ["reserved", "I4"],
      ["available", "I5"],
      ["no_seat", null],
      ["reserved", "I6"],
      ["available", "I7"],
      ["unavailable", "I8"],
      ["reserved", "I9"],
      ["available", "I10"],
    ],
  },
  {
    row: "J",
    seats: [
      ["available", "J1"],
      ["available", "J2"],
      ["no_seat", "J3"],
      ["available", "J4"],
      ["reserved", "J5"],
      ["no_seat", null],
      ["available", "J6"],
      ["reserved", "J7"],
      ["available", "J8"],
      ["unavailable", "J9"],
      ["reserved", "J10"],
    ],
  },
],


  /*
    Added data fields for date availability and showtimes for 7 days.
    Backend may provide any date string (ISO) or null for serverProvidedDate.
    selectedDate is the currently chosen date (can be null).
  */
  serverProvidedDate: null, // backend can send a date string like "2026-08-16" or null

  selectedDate: null, // UI can set this to a dateISO or null

  // availableDates covers 7 consecutive days starting from the main `date` (2026-08-15).
  // Each entry includes ISO date, human label, and an array of showtimes for that date.
  availableDates: [
    {
      dateISO: "2026-08-15",
      label: "Aug 15, 2026",
      showtimes: ["10:30 AM", "1:50 PM", "4:10 PM", "7:30 PM", "10:10 PM"]
    },
    {
      dateISO: "2026-08-16",
      label: "Aug 16, 2026",
      showtimes: ["10:30 AM", "1:50 PM", "4:10 PM", "7:30 PM", "10:10 PM"]
    },
    {
      dateISO: "2026-08-17",
      label: "Aug 17, 2026",
      showtimes: ["10:30 AM", "1:50 PM", "4:10 PM", "7:30 PM", "10:10 PM"]
    },
    {
      dateISO: "2026-08-18",
      label: "Aug 18, 2026",
      showtimes: ["10:30 AM", "1:50 PM", "4:10 PM", "7:30 PM", "10:10 PM"]
    },
    {
      dateISO: "2026-08-19",
      label: "Aug 19, 2026",
      showtimes: ["10:30 AM", "1:50 PM", "4:10 PM", "7:30 PM", "10:10 PM"]
    },
    {
      dateISO: "2026-08-20",
      label: "Aug 20, 2026",
      showtimes: ["10:30 AM", "1:50 PM", "4:10 PM", "7:30 PM", "10:10 PM"]
    },
    {
      dateISO: "2026-08-21",
      label: "Aug 21, 2026",
      showtimes: ["10:30 AM", "1:50 PM", "4:10 PM", "7:30 PM", "10:10 PM"]
    }
  ]
};

export const getSeatSelectionPageData = (contentSlug) => {
  const eventData = getEventPageData(contentSlug);
  const showSelection = getShowSelection(contentSlug) || {};

  return {
    ...DummyData,
    id: eventData.id,
    name: eventData.eventName,
    poster1: eventData.bannerImages?.[0] || DummyData.poster1,
    poster2: eventData.bannerImages?.[1] || DummyData.poster2,
    duration: eventData.duration,
    ageRating: eventData.ageLimit,
    normalRating: {
      average: eventData.rating?.average,
      totalRatings: eventData.rating?.totalRatings,
    },
    event_venue_name: showSelection.event_venue_name || eventData.venue?.name || DummyData.event_venue_name,
    event_venue_location_address: showSelection.event_venue_location_address || eventData.venue?.address || DummyData.event_venue_location_address,
    date: showSelection.selectedDate || eventData.date,
    selectedDate: showSelection.selectedDate || eventData.date,
    time: showSelection.selectedTime || eventData.time,
    selectedTime: showSelection.selectedTime || eventData.time,
    imdbRating: showSelection.imdbRating || eventData.rating?.average,
    availableDates: DummyData.availableDates.map((availableDate) => ({
      ...availableDate,
      showtimes: showSelection.showtimes || availableDate.showtimes,
    })),
  };
};

const useSeatBookingDataFetcher = (
  EventId,
  setBookingData,
  setLoading
) => {

  // ========================= API =========================
  // useEffect(() => {
  //   if (!EventId) return;
  //
  //   const fetchSeatBookingData = async () => {
  //     try {
  //       setLoading(true);
  //
  //       const res = await axios.get("mention_api_endpoint", {
  //         params: {
  //           EventId,
  //         },
  //       });
  //
  //       setBookingData(res.data);
  //     } catch (err) {
  //       console.error(err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //
  //   fetchSeatBookingData();
  // }, [EventId, setBookingData, setLoading]);

  // ========================= Dummy Data =========================
  useEffect(() => {
    setBookingData(getSeatSelectionPageData(EventId));
    setLoading(false);
  }, [EventId, setBookingData, setLoading]);
};

export default useSeatBookingDataFetcher;
