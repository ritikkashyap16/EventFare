import { useContext, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BookingContext } from "./FoodDrinksProvider.jsx";
import { recordBookingTransition, saveFoodFallback} from "./BookingData.js";
export default function PriceCard({ onAddToCart, onSkip }) {
  const navigate = useNavigate();
  const { movieSlug, eventSlug, seatSlug } = useParams();
  const contentSlug = movieSlug ?? eventSlug;
  const contentPath = eventSlug ? `/event/${contentSlug}` : `/movie/${contentSlug}`;
  const { bookingState, setBookingState } = useContext(BookingContext);
  const foodData = bookingState?.Fooddata || [];
  const foodCart = bookingState?.foodCart || [];

  const selectedFoods = useMemo(() => {
    return foodCart
      .map(cartItem => {
        const food = foodData.find(item => item.id === cartItem.id);
        if (!food) return null;
        return { ...food, count: cartItem.count };
      })
      .filter(Boolean);
  }, [foodCart, foodData]);

  const changeQuantity = (id, change) => {
    setBookingState(prev => {
      const currentCart = prev.foodCart || [];
      const item = currentCart.find(cartItem => cartItem.id === id);
      if (!item) return prev;

      const newCount = item.count + change;
      if (newCount <= 0) {
        return { ...prev, foodCart: currentCart.filter(cartItem => cartItem.id !== id) };
      }

      return {
        ...prev,
        foodCart: currentCart.map(cartItem =>
          cartItem.id === id ? { ...cartItem, count: newCount } : cartItem
        )
      };
    });
  };

  const subtotal = selectedFoods.reduce((total, item) => {
    const price = typeof item.price === "string"
      ? parseFloat(item.price.replace(/[^0-9.]/g, ""))
      : parseFloat(item.price);
    return total + price * item.count;
  }, 0);

  const tax = subtotal * 0.1;
  const convenienceFee = selectedFoods.length > 0 ? 20 : 0;
  const total = subtotal + tax + convenienceFee;

  const continueToPayment = (foods) => {
    const foodSubtotal = foods.reduce((totalValue, item) => {
      const price = typeof item.price === "string"
        ? parseFloat(item.price.replace(/[^0-9.]/g, ""))
        : parseFloat(item.price);
      return totalValue + price * item.count;
    }, 0);
    const foodTax = foodSubtotal * 0.1;
    const foodConvenienceFee = foods.length > 0 ? 20 : 0;

    const bookingPayload = {
      ...bookingState?.bookingData,
      selectedSeats: bookingState?.bookingData?.selectedSeats || [],
      foodItems: foods,
      foodSubtotal,
      foodTax,
      foodConvenienceFee,
      foodTotal: foodSubtotal + foodTax + foodConvenienceFee,
    };

    recordBookingTransition("food-and-drinks", bookingPayload);
    saveFoodFallback(foods, contentSlug);
    navigate(`${contentPath}/seat/${seatSlug}/food-and-drinks/payment`);
  };

  return (
    <div className="w-[20vw] h-full p-4 flex flex-col ml-[-4vw]">
      <h2 className="text-lg font-semibold mb-3">Selected Snacks</h2>

      <div className="max-h-[40vh] overflow-y-auto pr-2">
        {selectedFoods.length === 0 ? (
          <div className="py-3 text-center text-gray-400 text-sm">No snacks selected</div>
        ) : (
          <div className="flex flex-col">
            {selectedFoods.map(item => {
              const itemPrice = typeof item.price === "string"
                ? parseFloat(item.price.replace(/[^0-9.]/g, ""))
                : parseFloat(item.price);

              return (
                <div key={item.id} className="min-h-[7vh] p-2 border border-white/20 flex items-center justify-between gap-3 mt-2">
                  <span className="flex-1 text-sm font-medium truncate">{item.name}</span>
                  <span className="text-sm font-medium whitespace-nowrap">₹{itemPrice.toFixed(2)}</span>
                  <div className="flex items-center border border-white/20 rounded-md overflow-hidden shrink-0">
                    <button type="button" onClick={() => changeQuantity(item.id, -1)} className="w-8 h-8 flex items-center justify-center cursor-pointer hover:bg-white/10">−</button>
                    <span className="w-8 h-8 flex items-center justify-center text-sm">{item.count}</span>
                    <button type="button" onClick={() => changeQuantity(item.id, 1)} className="w-8 h-8 flex items-center justify-center cursor-pointer hover:bg-white/10">+</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-white/20">
        <h3 className="text-sm font-semibold mb-3">Price Details</h3>
        <div className="flex justify-between text-sm mb-2"><span className="text-gray-400">Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
        <div className="flex justify-between text-sm mb-2"><span className="text-gray-400">Tax</span><span>₹{tax.toFixed(2)}</span></div>
        <div className="flex justify-between text-sm mb-3"><span className="text-gray-400">Convenience Fee</span><span>₹{convenienceFee.toFixed(2)}</span></div>
        <div className="flex justify-between border-t border-white/20 pt-3 font-semibold"><span>Total</span><span>₹{total.toFixed(2)}</span></div>

        <button type="button" onClick={() => { onAddToCart?.(selectedFoods); continueToPayment(selectedFoods); }} className="w-full mt-4 py-2.5 rounded-sm bg-yellow-300 text-black hover:bg-yellow-600 cursor-pointer text-sm font-semibold">Add to Cart</button>
        <button type="button" onClick={() => { onSkip?.(); continueToPayment([]); }} className="w-full mt-2 py-2 text-sm text-gray-400 border rounded-sm hover:text-white cursor-pointer">Skip</button>
      </div>
    </div>
  );
}
