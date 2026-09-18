import { createContext, useState } from "react";
import { useParams } from "react-router-dom";

import useSeatBookingDataFetcher from "./SeatSelectionPage_data.js";

export const SeatBookingContext = createContext(null);

const SeatBookingPage = ({ children }) => {
  const { movieSlug, eventSlug, seatSlug } = useParams();
  const contentSlug = movieSlug ?? eventSlug;

  const [bookingData, setBookingData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedShow, setSelectedShow] = useState({ date: null, time: null });

  useSeatBookingDataFetcher(contentSlug, setBookingData, setLoading);

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-black text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="h-fit w-full">
    <SeatBookingContext.Provider
      value={{
        EventId: contentSlug,
        seatSlug,
        bookingData,
        selectedShow,
        setSelectedShow,
      }}
    >
      {children}
    </SeatBookingContext.Provider>
    </div>
  );
};

export default SeatBookingPage;
