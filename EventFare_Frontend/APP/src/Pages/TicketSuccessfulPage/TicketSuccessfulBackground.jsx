import { useContext } from "react";
import { BookingContext } from "./TicketBookingProvider.jsx";
import ProgressBar from "../../components/ProgressBar/ProgressBar.jsx";

const BackGroundimg = () => {
  const { bookingState } = useContext(BookingContext);

  return (
    <div className="w-full bg-[#050505] text-white">

      {/* BACKGROUND IMAGE */}
      <div className="relative h-[40vh] w-full overflow-hidden">

        <img
          src={
            bookingState?.image1 ||
            bookingState?.bg ||
            "/images/default-movie.jpg"
          }
          alt={
            bookingState?.transaction?.movie?.title ||
            "Event background"
          }
          className="absolute inset-0 h-full w-full object-cover grayscale"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/70" />

      </div>

      {/* PROGRESS BAR */}
      <ProgressBar currentPage="Tickets" />

    </div>
  );
};

export default BackGroundimg;
