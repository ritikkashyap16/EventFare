import { createContext, useContext } from "react";

export const HomePageContext = createContext(null);

export const useHomePage = () => {
  const context = useContext(HomePageContext);

  if (!context) {
    throw new Error("useHomePage must be used inside HomePageProvider");
  }

  return context;
};
