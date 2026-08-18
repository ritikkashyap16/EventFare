import { useContext } from "react";
import { BookingContext } from "./FoodDrinksProvider.jsx";

const FoodCard = ({ id, img, name, desc, price }) => {
  const { bookingState, setBookingState } = useContext(BookingContext);
  const foodCart = bookingState?.foodCart || [];
  const count = foodCart.find(item => item.id === id)?.count || 0;

  const handleAdd = () => {
    setBookingState(prev => {
      const foodCart = prev.foodCart || [];
      const exists = foodCart.find(item => item.id === id);

      if (exists) {
        return {
          ...prev,
          foodCart: foodCart.map(item =>
            item.id === id ? { ...item, count: item.count + 1 } : item
          )
        };
      }

      return { ...prev, foodCart: [...foodCart, { id, count: 1 }] };
    });
  };

  const handleRemove = () => {
    setBookingState(prev => {
      const foodCart = prev.foodCart || [];
      const exists = foodCart.find(item => item.id === id);
      if (!exists) return prev;

      if (exists.count === 1) {
        return { ...prev, foodCart: foodCart.filter(item => item.id !== id) };
      }

      return {
        ...prev,
        foodCart: foodCart.map(item =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
      };
    });
  };

  return (
    <div className="w-full h-[26vh] border border-white/20 rounded-lg p-2.5 flex flex-col bg-transparent overflow-hidden mt-[-1vh]">
      <div className="w-full h-[14vh] shrink-0 overflow-hidden rounded-md">
        <img src={img} alt={name} className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-col flex-1 min-h-0 px-[1px]">
        <h2 className="mt-[2px] text-[0.8rem] font-semibold truncate">{name}</h2>
        <p className="mt-[4px] text-[0.65rem] leading-tight text-gray-400 line-clamp-1">{desc}</p>

        <div className="mt-auto pt-[2px] flex items-center justify-between">
          <span className="text-[0.75rem] font-semibold">₹{price}</span>

          <div className="w-[3vw] h-[3vh] flex items-center border border-white/20 rounded-2xl overflow-hidden bg-gray-700">
            <button onClick={handleRemove} className="w-1/3 h-full flex items-center justify-center text-[0.7rem] cursor-pointer hover:bg-white/10">−</button>
            <span className="w-1/3 h-full flex items-center justify-center text-[0.65rem] font-medium">{count}</span>
            <button onClick={handleAdd} className="w-1/3 h-full flex items-center justify-center text-[0.7rem] cursor-pointer hover:bg-white/10">+</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
