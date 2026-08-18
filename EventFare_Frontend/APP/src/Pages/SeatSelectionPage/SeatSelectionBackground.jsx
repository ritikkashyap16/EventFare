import { useContext } from "react";
import { SeatBookingContext } from "./SeatBookingProvider.jsx";
import ProgressBar from "../../components/ProgressBar/ProgressBar.jsx";
const BackGroundimg = () => {
  const { bookingData } = useContext(SeatBookingContext);

  return (
    <div className="w-full bg-[#050505] text-white">
      <div className="relative w-full h-[40vh] overflow-hidden">
        <img
          src={bookingData?.poster1 || bookingData?.poster2 || "/images/default-movie.jpg"}
          alt={bookingData?.name || "Event background"}
          className="absolute inset-0 w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>
      <ProgressBar currentPage="Seats" />
    </div>
  );
};

export default BackGroundimg;
