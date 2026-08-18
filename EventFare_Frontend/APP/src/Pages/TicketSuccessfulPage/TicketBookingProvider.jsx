import { createContext, useEffect, useState } from "react";

import {
  getFoodItems,
} from "./TicketSuccessfulPage_data.js";

export const BookingContext = createContext(null);

const BookingPage = ({ children }) => {

  const [bookingState, setBookingState] = useState({});

  useEffect(() => {
    getFoodItems(null, setBookingState);
  }, []);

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
