import { useContext } from "react";
import { BookingContext } from "./TicketBookingProvider.jsx";
import TicketDetails from "./TicketDetails.jsx";

const formatLongDate = (value) => {
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value);
  if (!value || isNaN(d)) return "";
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
};

export default function TicketCard() {
  const { bookingState } = useContext(BookingContext);
  const data = bookingState;

  if (!data || !data.transaction?.movie) {
    return <div className="text-white">Loading ticket...</div>;
  }

  const movie = data.transaction.movie;

  return (
    <div className="w-full max-w-[780px] pt-[40px] text-white">
      <h1 className="m-0 text-[32px] font-bold leading-none text-[#FFFF00]">
        Payment {data.paymentStatus || "Successful"}!
      </h1>

      <p className="mt-4 mb-0 text-[13px] font-normal text-white">
        Your ticket for {movie.title} has been successfully purchased.
      </p>

      <TicketDetails data={data} movie={movie} formattedDate={formatLongDate(movie.date)} />
    </div>
  );
}