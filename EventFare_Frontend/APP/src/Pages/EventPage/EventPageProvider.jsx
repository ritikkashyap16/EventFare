import { createContext, useState } from "react";
import { useLocation } from "react-router-dom";
import useEventPageDataFetcher from "./EventPage_data";

export const EventContext = createContext(null);

const EventPage = ({ children}) => {
  const location = useLocation();
  const { MovieId } = location.state || {};

  const [eventData, setEventData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Use This after All Pages are connected if (!MovieId) return <></>;

  useEventPageDataFetcher(
    MovieId,
    setEventData,
    setLoading
  );

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <EventContext.Provider
      value={{
        MovieId,
        eventData,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export default EventPage;
