import { useContext } from "react";
import { BookingContext } from "./TicketBookingProvider.jsx";
import TicketDetails from "./TicketDetails.jsx";

export default function TicketCard() {
  const { bookingState } = useContext(BookingContext);

  const data = bookingState;

  if (!data || !data.transaction?.movie) {
    return <div className="text-white">Loading ticket...</div>;
  }

  const movie = data.transaction.movie;

  const formattedDate = new Date(movie.date).toLocaleDateString(
    "en-US",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <div className="relative mx-auto mb-[1.5vh]  ml-[6vw] w-[48.75vw] text-white">

      {/* ================= MAIN CARD ================= */}

      <div className="w-full overflow-hidden bg-transparent">

        {/* ================= HEADER ================= */}

        <div className="px-[2.6vw] pb-[0.3vw] pt-[1.95vw]">

          <h1 className="m-0 text-[2.08vw] font-bold leading-none text-[#ffff3f]">
            Payment {data.paymentStatus || "Successful"}!
          </h1>

          <p className="mb-0 mt-[1.17vw] text-[0.878vw] font-normal text-white">
            Your ticket for {movie.title} has been successfully purchased.
          </p>

        </div>

        {/* ================= DETAILS ================= */}

        <TicketDetails
          data={data}
          movie={movie}
          formattedDate={formattedDate}
        />

      </div>
    </div>
  );
}
