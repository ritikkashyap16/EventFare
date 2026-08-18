import { useContext } from "react";
import { BookingContext } from "./TicketBookingProvider.jsx";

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
      day: "numeric",
      month: "short",
    }
  );

  return (
    <div className=" w-[24vw] text-white h-fit relative top-[-20.8vh] ml-[3vw]">

      {/* ================= MAIN CARD ================= */}

      <div
        className="
          relative z-10
          w-full
          overflow-hidden
          rounded-b-[3%
          ]
          bg-[#1b1b22]
        "
      >

        {/* ================= IMAGE ================= */}

        <div className="h-[50.23vh] w-full overflow-hidden border-0 rounded-t-lg">
          <img
            src={data.image1 }
            alt={movie.title}
            className="h-full w-full object-cover"
          />
        </div>

        {/* ================= DETAILS ================= */}

        <div className="px-[7.776%] pb-[10.224%] pt-[6.576%]">

          {/* TITLE */}

          <h1 className="m-0 text-[1.152vw] font-semibold leading-tight">
            {movie.title}
          </h1>

          {/* DURATION */}

          <p className="mb-[7.2%] mt-[2.088%] text-[0.888vw] font-light text-[#bdbdc5]">
            2h 35m
          </p>

          {/* VENUE */}

          <h2 className="m-0 mb-[2.088%] text-[0.936vw] font-normal">
            Regal Gallery Place
          </h2>

          <p className="m-0 text-[0.648vw] text-[#29c5c9]">
            701 Seventh Street Northwest, Washington, DC
          </p>

          {/* ================= DATE | TIME | SEATS ================= */}

          <div className="mt-[7.2%] flex w-full items-stretch">

            {/* DATE */}

            <div className="flex flex-1 flex-col items-center justify-center gap-[9.6%] text-center">
              <span className="text-[14.4px] text-[#bdbdc5]">
                Date
              </span>

              <strong className="whitespace-nowrap text-[14.4px] font-normal">
                {formattedDate}
              </strong>
            </div>

            {/* LINE */}

            <div className="mx-[5.208%] w-[0.096vw] bg-[#aaa]" />

            {/* TIME */}

            <div className="flex flex-1 flex-col items-center justify-center gap-[9.6%] text-center">
              <span className="text-[14.4px] text-[#bdbdc5]">
                Time
              </span>

              <strong className="whitespace-nowrap text-[14.4px] font-normal">
                {movie.time}
              </strong>
            </div>

            {/* LINE */}

            <div className="mx-[5.208%] w-[0.096vw] bg-[#aaa]" />

            {/* SEATS */}

            <div className="flex flex-[1.5] flex-col items-center justify-center gap-[9.6%] text-center">
              <span className="text-[14.4px] text-[#bdbdc5]">
                Seats
              </span>

              <strong className="whitespace-nowrap text-[0.936vw] font-normal">
                {movie.seats.slice(0, 5).join(", ")}
                {movie.seats.length > 5 ? "..." : ""}
              </strong>
            </div>

          </div>
        </div>
      </div>

      {/* ================= QR CARD ================= */}

      <div
        className="
          relative z-0
          w-full
          rounded-[3%]
          bg-[#1b1b22]
          px-[4.176%]
          pb-[4.176%]
          pt-[5.208%]
        "
      >

        {/* ================= ORDER NUMBER ================= */}

        <div className="mb-[5.208%] text-[0.888vw] text-[#dedee3]">
          Order Number:

          <span className="ml-[2.088%] font-normal">
            {data.orderId}
          </span>
        </div>

        {/* ================= QR IMAGE ================= */}

        <div
          className="
            flex
            h-[20.34vh]
            w-full
            items-center
            justify-center
            overflow-hidden
            rounded-[4%]
            bg-white
          "
        >
          <img
            src={data.qrCode}
            alt="Ticket QR Code"
            className="h-full w-full object-contain p-[1.56%]"
          />
        </div>

      </div>
    </div>
  );
}
