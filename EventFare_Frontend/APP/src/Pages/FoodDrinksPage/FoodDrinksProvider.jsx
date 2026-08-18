import { createContext, useEffect, useState } from "react";

import {
  getBookingFallback,
  getFoodFallback,
} from "./BookingData.js";

import { getFoodItems } from "./FoodDrinksPage_data";

export const BookingContext = createContext(null);

const BookingPage = ({ children }) => {

  const [bookingState, setBookingState] = useState({});


  // Load booking + food data once
  useEffect(() => {

    const bookingData = getBookingFallback();
    const foodData = getFoodFallback();

    setBookingState({
      bookingData: bookingData,
      foodData: foodData,
    });

    // Fetch food items - function will update state when done
    getFoodItems(bookingData, setBookingState);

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
