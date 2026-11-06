import { createContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  getBookingFallback,
  getFoodFallback,
} from "./BookingData.js";

import { getFoodItems } from "./FoodDrinksPage_data";

export const BookingContext = createContext(null);

const BookingPage = ({ children }) => {
  const { movieSlug, eventSlug } = useParams();
  const contentSlug = movieSlug ?? eventSlug;

  const [bookingState, setBookingState] = useState({});

  useEffect(() => {

    const bookingData = getBookingFallback(contentSlug);
    const foodData = getFoodFallback(contentSlug);

    setBookingState({
      bookingData: bookingData,
      foodData: foodData,
    });

    getFoodItems(bookingData, setBookingState);

  }, [contentSlug]);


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
