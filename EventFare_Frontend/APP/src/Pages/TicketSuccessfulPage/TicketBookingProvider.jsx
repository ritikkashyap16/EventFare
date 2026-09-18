import { createContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  getTicketSuccessfulPageData,
} from "./TicketSuccessfulPage_data.js";

export const BookingContext = createContext(null);

const BookingPage = ({ children }) => {

  const [bookingState, setBookingState] = useState({});
  const { movieSlug, eventSlug } = useParams();

  useEffect(() => {
    setBookingState(getTicketSuccessfulPageData(movieSlug, eventSlug));
  }, [movieSlug, eventSlug]);

  return (
    <BookingContext.Provider
      value={{
        bookingState,
        setBookingState,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export default BookingPage;
