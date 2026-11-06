import { useContext } from "react";
import { Plus, Minus } from "lucide-react";
import { BookingContext } from "./FoodDrinksProvider.jsx";

const FoodCard = ({ id, img, name, desc, price }) => {
  const { bookingState, setBookingState } = useContext(BookingContext);
  const foodCart = bookingState?.foodCart || [];
  const count = foodCart.find((item) => item.id === id)?.count || 0;

  const handleAdd = () => {
    setBookingState((prev) => {
      const foodCart = prev.foodCart || [];
      const exists = foodCart.find((item) => item.id === id);

      if (exists) {
        return {
          ...prev,
          foodCart: foodCart.map((item) =>
            item.id === id ? { ...item, count: item.count + 1 } : item
          ),
        };
      }

      return { ...prev, foodCart: [...foodCart, { id, count: 1 }] };
    });
  };

  const handleRemove = () => {
    setBookingState((prev) => {
      const foodCart = prev.foodCart || [];
      const exists = foodCart.find((item) => item.id === id);
      if (!exists) return prev;

      if (exists.count === 1) {
        return { ...prev, foodCart: foodCart.filter((item) => item.id !== id) };
      }

      return {
        ...prev,
        foodCart: foodCart.map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        ),
      };
    });
  };

  return (
    <div
      className={`w-full h-[204px] p-3 flex flex-col rounded-[4px] border-2 transition-colors ${
        count > 0 ? "border-[#FFFF00]" : "border-[#2B2B36]"
      }`}
    >
      <div className="h-[100px] shrink-0 flex items-center justify-center">
        <img src={img} alt={name} className="max-h-full max-w-full object-contain" />
      </div>

      <h2 className="mt-3 text-[13px] font-medium truncate">{name}</h2>
      <p className="mt-1 text-[11px] text-[#8C8C9A] truncate">{desc}</p>

      <div className="mt-auto flex items-center justify-between">
        <span className="text-[13px] font-bold">₹{Number(price).toFixed(2)}</span>

        <div className="h-[24px] px-2 flex items-center gap-2 rounded-full bg-[#2A2A33] text-xs font-semibold">
          <button
            type="button"
            onClick={handleRemove}
            disabled={count === 0}
            className="flex items-center disabled:text-white/30 cursor-pointer disabled:cursor-default"
          >
            <Minus size={10} strokeWidth={3} />
          </button>
          <span className="min-w-[8px] text-center">{count}</span>
          <button type="button" onClick={handleAdd} className="flex items-center cursor-pointer">
            <Plus size={10} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;