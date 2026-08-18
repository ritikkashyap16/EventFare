import { Sofa, X, Minimize2 } from "lucide-react";
import PricesCard from "./Prices.jsx";

const LargeSeatCard = ({
  bookingData,
  selectedSeats,
  toggleSeat,
  getSeatClass,
  onAddToCart,
  onCancel,
  onClose,
}) => {
  return (
    <div className="w-[100vw] h-[100vh] p-[2vh] flex items-center justify-center bg-[#0D0D12]">

      <div className="w-full h-full rounded-[16px] bg-[#17171F] border border-[#343442] shadow-2xl flex flex-col overflow-hidden">

        {/* ================= HEADER ================= */}

        <div className="w-full h-[9vh] px-[3vw] flex items-center justify-between border-b border-[#292933] shrink-0">

          <div className="flex items-center gap-3 text-white text-[1vw] font-bold">
            <Sofa size={24} className="text-[#FFFF00] fill-[#FFFF00]" />
            <span>Select Your Seats</span>
          </div>

          <button type="button" onClick={onClose} className="w-[40px] h-[40px] rounded-full flex items-center justify-center bg-[#25252F] text-white hover:bg-[#353542] transition-all">
            <Minimize2 size={19} />
          </button>

        </div>

        {/* ================= BODY ================= */}

        <div className="flex-1 min-h-0 flex overflow-hidden">

          {/* ================= SEAT AREA ================= */}

          <div className="flex-1 min-w-0 min-h-0 overflow-auto px-[5vw] py-[5vh]">

            <div className="w-fit min-w-max mx-auto flex flex-col items-center">

              {/* ================= STAGE ================= */}

              <div className="relative w-[90%] min-w-[300px] h-[6vh] bg-[#484957] flex items-center justify-center text-[#aaaabc] text-[1vw] mb-[5vh]" style={{ clipPath: "polygon(0% 0%, 100% 0%, 86% 100%, 14% 100%)" }}>
                Stage
              </div>

              {/* ================= SEATS ================= */}

              <div className="w-fit flex flex-col gap-[1.5vh]">

                {bookingData.seats.map((row) => (
                  <div key={row.row} className="relative w-full flex items-center justify-center">

                    {/* LEFT LABEL */}

                    <div className="absolute left-[-2.5vw] text-white font-bold text-[0.9vw] leading-none">
                      {row.row}
                    </div>

                    {/* SEATS */}

                    <div className="flex items-center justify-center gap-[0.25vw]">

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

                    {/* RIGHT LABEL */}

                    <div className="absolute right-[-2.5vw] text-white font-bold text-[0.9vw] leading-none">
                      {row.row}
                    </div>

                  </div>
                ))}

              </div>

              {/* ================= SELECTED SEATS ================= */}

              {selectedSeats.length > 0 && (
                <div className="w-[80%] mt-[4vh] flex items-center justify-between text-[#6DE7E7] text-[0.7vw]">

                  <div className="flex items-center gap-2">
                    <Sofa size={18} strokeWidth={2.5} className="text-[#FFFF00] fill-[#FFFF00]" />
                    <span>{selectedSeats.length} Selected Seat{selectedSeats.length > 1 ? "s" : ""}</span>
                  </div>

                  <div className="font-semibold">
                    {selectedSeats.join(", ")}
                  </div>

                </div>
              )}

              {/* ================= LEGEND ================= */}

              <div className="w-[80%] mt-[3vh] mb-[3vh] flex items-center justify-center gap-[2vw] flex-wrap">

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

          </div>

          {/* ================= PRICE CARD ================= */}

          <div className="w-[25vw] min-w-[300px] h-full p-[4vh] flex justify-center items-start border-l border-[#292933] overflow-y-auto px-[5vw]">

            <PricesCard selectedSeatsCount={selectedSeats.length} ticketPrices={bookingData.ticketPrices} selectedSeats={selectedSeats} onAddToCart={onAddToCart} onCancel={onCancel} />

          </div>

        </div>

      </div>

    </div>
  );
};

export default LargeSeatCard;
