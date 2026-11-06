import { Sofa } from "lucide-react";

const SmallSeatCard = ({ bookingData, selectedSeats, toggleSeat, getSeatClass }) => {
  return (
    <div className="w-full flex flex-col items-center">
     
      <div
        className="w-[500px] max-w-full h-[70px] bg-[#484957] flex items-center justify-center text-[#aaaabc] text-sm"
        style={{ clipPath: "polygon(0% 0%, 100% 0%, 88% 100%, 12% 100%)" }}
      >
        Stage
      </div>
      <div className="w-[420px] max-w-full h-[40px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,200,0.18),transparent_70%)]" />

      <div className="mt-2 flex flex-col gap-[20px]">
        {bookingData.seats.map((row) => (
          <div
            key={row.row}
            className={`relative flex items-center justify-center ${row.gapAfter ? "mb-[34px]" : ""}`}
          >
            <span className="absolute -left-[34px] w-4 text-center text-white font-bold text-sm leading-none">
              {row.row}
            </span>

            <div className="flex items-center gap-2">
              {row.seats.map(([status, seatNo], index) => {
                if (status === "no_seat" || seatNo === null) {
                  return <div key={`empty-${index}`} className="w-[20px] h-[20px] shrink-0" />;
                }

                const isSelected = selectedSeats.includes(seatNo);

                return (
                  <button
                    key={seatNo}
                    type="button"
                    disabled={status === "reserved" || status === "unavailable"}
                    onClick={() => toggleSeat(seatNo)}
                    className="w-[20px] h-[20px] shrink-0 flex items-center justify-center transition-transform duration-150 hover:scale-110 disabled:hover:scale-100 disabled:cursor-not-allowed"
                  >
                    <Sofa size={20} strokeWidth={2.5} className={getSeatClass(status, isSelected)} />
                  </button>
                );
              })}
            </div>

            <span className="absolute -right-[34px] w-4 text-center text-white font-bold text-sm leading-none">
              {row.row}
            </span>
          </div>
        ))}
      </div>

      {selectedSeats.length > 0 && (
        <div className="w-full max-w-[440px] mt-8 flex items-center justify-between text-sm">
          <span className="text-white">
            Total Selected Seats: <span className="ml-1 text-[#FFFF00]">{selectedSeats.length}</span>
          </span>
          <span className="text-[#FFFF00]">{selectedSeats.join(", ")}</span>
        </div>
      )}
      <div className="mt-10 flex items-center justify-center gap-6 flex-wrap text-white text-sm">
        {[
          ["Available", "text-[#FFFFF0] fill-[#FFFFF0]"],
          ["Reserved", "text-[#4B4B00] fill-[#4B4B00]"],
          ["Selected", "text-[#FFFF00] fill-[#FFFF00]"],
          ["Unavailable", "text-[#414254] fill-[#414254]"],
        ].map(([label, cls]) => (
          <div key={label} className="flex items-center gap-2">
            <Sofa size={20} strokeWidth={2.5} className={cls} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SmallSeatCard;