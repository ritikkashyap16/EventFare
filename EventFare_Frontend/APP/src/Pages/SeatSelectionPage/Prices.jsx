import { useMemo, useState } from "react";
import { Plus, Minus } from "lucide-react";

const TicketSelectionCard = ({
  selectedSeatsCount,
  ticketPrices,
  selectedSeats,
  onAddToCart,
  onCancel,
}) => {
  const [counts, setCounts] = useState({ adult: 0, senior: 0, child: 0 });

  const totalSelected = counts.adult + counts.senior + counts.child;

  const totalAmount = useMemo(
    () =>
      counts.adult * ticketPrices.adult +
      counts.senior * ticketPrices.senior +
      counts.child * ticketPrices.child,
    [counts, ticketPrices]
  );

  const changeCount = (type, delta) => {
    if (delta > 0 && totalSelected >= selectedSeatsCount) return;
    setCounts((prev) => ({ ...prev, [type]: Math.max(0, prev[type] + delta) }));
  };

  const ticketCards = [
    { key: "adult", title: "Adult" },
    { key: "senior", title: "Senior" },
    { key: "child", title: "Child" },
  ];

  return (
    <div className="w-full flex flex-col text-white">
      <h2 className="text-base font-medium mb-5">Selected Seats</h2>

      <div className="flex flex-col gap-4">
        {ticketCards.map(({ key, title }) => (
          <div
            key={key}
            className="w-full h-[48px] px-3 flex items-center justify-between border border-[#3B3B46] rounded-[4px]"
          >
            <div className="flex items-center gap-2 text-sm">
              <span>{title}</span>
              <span className="text-[#A7A7B5] text-xs">₹{ticketPrices[key].toFixed(2)}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => changeCount(key, -1)}
                disabled={counts[key] === 0}
                className="disabled:text-white/30"
              >
                <Minus size={16} strokeWidth={2.5} />
              </button>

              <span className="min-w-[14px] text-center text-sm font-semibold">{counts[key]}</span>

              <button
                type="button"
                onClick={() => changeCount(key, 1)}
                disabled={selectedSeatsCount === 0 || totalSelected >= selectedSeatsCount}
                className="disabled:text-white/30"
              >
                <Plus size={16} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between text-sm font-medium">
        <span>Total Payment:</span>
        <span>₹{totalAmount.toFixed(2)}</span>
      </div>

      <button
        type="button"
        disabled={selectedSeatsCount === 0 || totalSelected !== selectedSeatsCount}
        onClick={() =>
          onAddToCart?.({
            adult: counts.adult,
            child: counts.child,
            senior: counts.senior,
            totalTickets: totalSelected,
            totalAmount,
            selectedSeats,
          })
        }
        className="mt-7 w-full h-[48px] rounded-[2px] bg-gradient-to-b from-[#F6C744] to-[#D9A21B] text-black text-sm font-bold transition hover:brightness-95 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Add to Cart
      </button>

      <button
        type="button"
        onClick={onCancel}
        className="mt-2 w-full h-[48px] rounded-[2px] border-2 border-white bg-black text-white text-sm font-bold transition hover:bg-white/10"
      >
        Cancel
      </button>
    </div>
  );
};

export default TicketSelectionCard;