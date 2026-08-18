import { Sofa } from "lucide-react";

const SmallSeatCard = ({
  bookingData,
  selectedSeats,
  toggleSeat,
  getSeatClass,
}) => {
  return (
    <div className="w-fit min-w-[35vw] flex flex-col items-center">

       <div className="relative w-[90%] h-[6vh] bg-[#484957] border-0 shadow-[0_8px_25px_rgba(255,255,255,0.25)] flex items-center justify-center text-[#aaaabc] text-[1vw] mb-[4vh]" style={{ clipPath: "polygon(0% 0%, 100% 0%, 86% 100%, 14% 100%)" }}>
        Stage
      </div>
      
      <div className="w-fit flex flex-col gap-[1.15vh]">
        {bookingData.seats.map((row) => (
          <div key={row.row} className="relative w-full flex items-center justify-center">

            <div className="absolute left-[-2vw] text-white font-bold text-[0.9vw] leading-none">
              {row.row}
            </div>

            <div className="flex items-center justify-center gap-[0.18vw]">
              {row.seats.map(([status, seatNo], index) => {
                if (status === "no_seat" || seatNo === null) {
                  return <div key={`empty-${index}`} className="w-[23px] h-[34px] shrink-0" />;
                }

                const isSelected = selectedSeats.includes(seatNo);

                return (
                  <button key={seatNo} type="button" disabled={status === "reserved" || status === "unavailable"} onClick={() => toggleSeat(seatNo)} className="relative w-[23px] h-[35px] shrink-0 flex flex-col items-center justify-start transition-all duration-150 hover:scale-110 disabled:hover:scale-100">
                    <Sofa size={22} strokeWidth={2.5} className={getSeatClass(status, isSelected)} />

                    {isSelected && (
                      <span className="absolute top-[21px] left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#111111] text-[#FFFF00] border border-[#FFFF00] rounded-[3px] px-[3px] py-[1px] text-[6px] font-bold leading-none z-20">
                        {seatNo}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="absolute right-[-2vw] text-white font-bold text-[0.9vw] leading-none">
              {row.row}
            </div>

          </div>
        ))}
      </div>

      {selectedSeats.length > 0 && (
        <div className="w-[70%] mt-[3vh] flex items-center justify-between text-[#6DE7E7] text-[0.65vw]">
          <div className="flex items-center gap-2">
            <Sofa size={18} strokeWidth={2.5} className="text-[#FFFF00] fill-[#FFFF00]" />
            <span>{selectedSeats.length} Selected Seat{selectedSeats.length > 1 ? "s" : ""}</span>
          </div>

          <div className="font-semibold">
            {selectedSeats.join(", ")}
          </div>
        </div>
      )}

      <div className="w-[75%] mt-[3vh] flex items-center justify-center gap-[1.5vw] flex-wrap">

        <div className="flex items-center gap-1">
          <Sofa size={18} strokeWidth={2.5} className="text-[#FFFFF0] fill-[#FFFFF0]" />
          <span className="text-white text-[0.65vw]">Available</span>
        </div>

        <div className="flex items-center gap-1">
          <Sofa size={18} strokeWidth={2.5} className="text-[#4B4B00] fill-[#4B4B00]" />
          <span className="text-white text-[0.65vw]">Reserved</span>
        </div>

        <div className="flex items-center gap-1">
          <Sofa size={18} strokeWidth={2.5} className="text-[#FFFF00] fill-[#FFFF00]" />
          <span className="text-white text-[0.65vw]">Selected</span>
        </div>

        <div className="flex items-center gap-1">
          <Sofa size={18} strokeWidth={2.5} className="text-[#414254] fill-[#414254]" />
          <span className="text-white text-[0.65vw]">Unavailable</span>
        </div>

      </div>

    </div>
  );
};

export default SmallSeatCard;
