import { createContext, useState } from "react";
import { useParams } from "react-router-dom";
import useEventPageDataFetcher from "./EventPage_data";

export const EventContext = createContext(null);

const EventPage = ({ children}) => {
  const { movieSlug, eventSlug } = useParams();
  const contentSlug = movieSlug ?? eventSlug;

  const [eventData, setEventData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Use This after All Pages are connected if (!MovieId) return <></>;

  useEventPageDataFetcher(contentSlug, setEventData, setLoading);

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
        MovieId: contentSlug,
        eventData,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export default EventPage;
