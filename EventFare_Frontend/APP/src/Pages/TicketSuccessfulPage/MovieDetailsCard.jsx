import { useContext } from "react";
import { BookingContext } from "./TicketBookingProvider.jsx";

const formatShortDate = (value) => {
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value);
  if (!value || isNaN(d)) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};

export default function TicketLeftCard() {
  const { bookingState } = useContext(BookingContext);
  const data = bookingState;

  if (!data || !data.transaction?.movie) {
    return <div className="text-white">Loading ticket...</div>;
  }

  const movie = data.transaction.movie;
  const seats = movie.seats || [];

  return (
    <div className="w-[329px] shrink-0 -mt-[112px] text-white">
      
      <div className="overflow-hidden rounded-t-[8px] rounded-b-[16px] bg-[#1b1b22]">
        <div className="h-[223px] w-full overflow-hidden">
          <img
            src={data.image2 || data.image1}
            alt={movie.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="px-6 pt-[26px] pb-5">
          <h1 className="m-0 text-[18px] font-semibold leading-tight">{movie.title}</h1>
          <p className="mt-1 mb-4 text-[13px] text-[#bdbdc5]">{movie.duration}</p>

          <h2 className="m-0 text-[15px] font-medium">{movie.venueName}</h2>
          <p className="mt-1 mb-0 text-[11px] font-medium text-[#FFFF00]">{movie.venueAddress}</p>

          <div className="mt-5 flex items-stretch">
            <div className="flex flex-1 flex-col items-start justify-center gap-1">
              <span className="text-[11px] text-[#bdbdc5]">Date</span>
              <strong className="whitespace-nowrap text-[15px] font-normal">
                {formatShortDate(movie.date)}
              </strong>
            </div>

            <div className="mx-3 w-px bg-[#aaa]" />

            <div className="flex flex-1 flex-col items-center justify-center gap-1">
              <span className="text-[11px] text-[#bdbdc5]">Time</span>
              <strong className="whitespace-nowrap text-[15px] font-normal">{movie.time}</strong>
            </div>

            <div className="mx-3 w-px bg-[#aaa]" />

            <div className="flex flex-[1.6] flex-col items-center justify-center gap-1">
              <span className="text-[11px] text-[#bdbdc5]">Seats</span>
              <strong className="whitespace-nowrap text-[15px] font-normal">
                {seats.slice(0, 4).join(", ")}
                {seats.length > 4 ? "..." : ""}
              </strong>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-[2px] rounded-[16px] bg-[#1b1b22] px-6 pt-5 pb-5">
        <div className="mb-4 text-[13px] font-semibold text-[#dedee3]">
          Order Number: <span className="ml-1 font-normal">{data.orderId}</span>
        </div>

        <div className="mx-auto flex h-[94px] w-[94px] items-center justify-center overflow-hidden bg-white">
          <img src={data.qrCode} alt="Ticket QR Code" className="h-full w-full object-contain" />
        </div>
      </div>
    </div>
  );
}