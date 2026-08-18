import { createContext, useState, useContext } from "react";
import { useLocation } from "react-router-dom";

import useSeatBookingDataFetcher from "./SeatSelectionPage_data.js";

export const SeatBookingContext = createContext(null);

const SeatBookingPage = ({ children }) => {
  const location = useLocation();
  const { EventId } = location.state || {};

  const [bookingData, setBookingData] = useState(null);
  const [loading, setLoading] = useState(true);

  useSeatBookingDataFetcher(EventId, setBookingData, setLoading);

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
        EventId,
        bookingData,
      }}
    >
      {children}
    </SeatBookingContext.Provider>
    </div>
  );
};

export default SeatBookingPage;
