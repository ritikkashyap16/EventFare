import { useMemo, useState } from "react";
import { Plus, Minus } from "lucide-react";

const TicketSelectionCard = ({
  selectedSeatsCount,
  ticketPrices,
  selectedSeats,
  onAddToCart,
  onCancel,
}) => {
  const [adult, setAdult] = useState(0);
  const [child, setChild] = useState(0);
  const [senior, setSenior] = useState(0);

  const totalSelected = adult + child + senior;

  const totalAmount = useMemo(() => {
    return (
      adult * ticketPrices.adult +
      child * ticketPrices.child +
      senior * ticketPrices.senior
    );
  }, [adult, child, senior, ticketPrices]);

  const changeCount = (type, delta) => {
    if (delta > 0 && totalSelected >= selectedSeatsCount) {
      return;
    }

    if (type === "adult") {
      setAdult((prev) => Math.max(0, prev + delta));
    }

    if (type === "senior") {
      setSenior((prev) => Math.max(0, prev + delta));
    }

    if (type === "child") {
      setChild((prev) => Math.max(0, prev + delta));
    }
  };

  const ticketCards = [
    {
      key: "adult",
      title: "Adult",
      price: ticketPrices.adult,
      count: adult,
    },
    {
      key: "senior",
      title: "Senior",
      price: ticketPrices.senior,
      count: senior,
    },
    {
      key: "child",
      title: "Child",
      price: ticketPrices.child,
      count: child,
    },
  ];

  return (
    <div className="w-full flex flex-col relative top-5 right-10">

      {/* ================= TITLE ================= */}
      <h2
        className="
          text-white
          text-[1vw]
          font-medium
          leading-none
          mb-[2.7vh]
        "
      >
        Selected Seats
      </h2>

      {/* ================= TICKET ROWS ================= */}
      <div className="flex flex-col gap-[2.1vh]">

        {ticketCards.map((ticket) => (
          <div
            key={ticket.key}
            className="
              w-full
              h-[5.3vh]
              min-h-[40px]
              border
              border-[#3B3B46]
              rounded-[4px]
              flex
              items-center
              justify-between
              px-[1.2vw]
            "
          >
            {/* LEFT SIDE */}
            <div className="flex items-center gap-[0.55vw]">

              <span
                className="
                  text-white
                  text-[0.97vw]
                  font-medium
                  whitespace-nowrap
                "
              >
                {ticket.title}
              </span>

              <span
                className="
                  text-[#A7A7B5]
                  text-[0.83vw]
                  font-semibold
                  whitespace-nowrap
                "
              >
                ${ticket.price.toFixed(2)}
              </span>

            </div>

            {/* RIGHT SIDE COUNTER */}
            <div className="flex items-center gap-[0.85vw]">

              {/* MINUS */}
              <button
                type="button"
                onClick={() =>
                  changeCount(ticket.key, -1)
                }
                disabled={ticket.count === 0}
                className="
                  flex
                  items-center
                  justify-center
                  text-white
                  disabled:text-white/30
                  transition
                "
              >
                <Minus
                  size={18}
                  strokeWidth={2.5}
                />
              </button>

              {/* COUNT */}
              <span
                className="
                  w-[1vw]
                  min-w-[14px]
                  text-center
                  text-white
                  text-[0.9vw]
                  font-semibold
                "
              >
                {ticket.count}
              </span>

              {/* PLUS */}
              <button
                type="button"
                onClick={() =>
                  changeCount(ticket.key, 1)
                }
                disabled={
                  selectedSeatsCount === 0 ||
                  totalSelected >= selectedSeatsCount
                }
                className="
                  flex
                  items-center
                  justify-center
                  text-white
                  disabled:text-white/30
                  transition
                "
              >
                <Plus
                  size={18}
                  strokeWidth={2.5}
                />
              </button>

            </div>
          </div>
        ))}

      </div>

      {/* ================= TOTAL PAYMENT ================= */}
      <div
        className="
          w-full
          mt-[4.5vh]
          flex
          items-center
          justify-between
        "
      >
        <span
          className="
            text-white
            text-[0.93vw]
            font-semibold
            whitespace-nowrap
          "
        >
          Total Payment:
        </span>

        <span
          className="
            text-white
            text-[0.93vw]
            font-semibold
            whitespace-nowrap
          "
        >
          ${totalAmount.toFixed(2)}
        </span>
      </div>

      {/* ================= ADD TO CART ================= */}
      <button
        type="button"
        disabled={
          selectedSeatsCount === 0 ||
          totalSelected !== selectedSeatsCount
        }
        onClick={() =>
          onAddToCart?.({
            adult,
            child,
            senior,
            totalTickets: totalSelected,
            totalAmount,
            selectedSeats,
          })
        }
        className="
          w-full
          h-[6vh]
          hover:cursor-pointer
          min-h-[43px]
          mt-[4.5vh]
          rounded-[4px]
          bg-[#FFFF00]
          text-black
          text-[0.97vw]
          font-semibold
          transition
          hover:bg-[#eeee00]
          disabled:bg-[#FFFF00]/30
          disabled:text-black/40
          disabled:cursor-not-allowed
        "
      >
        Add to Cart
      </button>

      {/* ================= CANCEL ================= */}
      <button
        type="button"
        onClick={onCancel}
        className="
          w-full
          h-[5.3vh]
          min-h-[40px]
          mt-[1.3vh]
          rounded-[4px]
          border
          border-white
          bg-transparent
          text-white
          text-[0.93vw]
          font-semibold
          transition
          hover:bg-white/5
        "
      >
        Cancel
      </button>

    </div>
  );
};

export default TicketSelectionCard;