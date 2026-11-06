import { useContext, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Plus, Minus } from "lucide-react";
import { BookingContext } from "./FoodDrinksProvider.jsx";
import { recordBookingTransition, saveFoodFallback } from "./BookingData.js";

const toNumber = (price) =>
  typeof price === "string"
    ? parseFloat(price.replace(/[^0-9.]/g, ""))
    : parseFloat(price);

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
      .map((cartItem) => {
        const food = foodData.find((item) => item.id === cartItem.id);
        if (!food) return null;
        return { ...food, count: cartItem.count };
      })
      .filter(Boolean);
  }, [foodCart, foodData]);

  const changeQuantity = (id, change) => {
    setBookingState((prev) => {
      const currentCart = prev.foodCart || [];
      const item = currentCart.find((cartItem) => cartItem.id === id);
      if (!item) return prev;

      const newCount = item.count + change;
      if (newCount <= 0) {
        return { ...prev, foodCart: currentCart.filter((cartItem) => cartItem.id !== id) };
      }

      return {
        ...prev,
        foodCart: currentCart.map((cartItem) =>
          cartItem.id === id ? { ...cartItem, count: newCount } : cartItem
        ),
      };
    });
  };

  const total = selectedFoods.reduce((sum, item) => sum + toNumber(item.price) * item.count, 0);
  const hasItems = selectedFoods.length > 0;

  const continueToPayment = (foods) => {
    const foodTotal = foods.reduce((sum, item) => sum + toNumber(item.price) * item.count, 0);

    const bookingPayload = {
      ...bookingState?.bookingData,
      selectedSeats: bookingState?.bookingData?.selectedSeats || [],
      foodItems: foods,
      foodSubtotal: foodTotal,
      foodTax: 0,
      foodConvenienceFee: 0,
      foodTotal,
    };

    recordBookingTransition("food-and-drinks", bookingPayload);
    saveFoodFallback(foods, contentSlug);
    navigate(`${contentPath}/seat/${seatSlug}/food-and-drinks/payment`);
  };

  return (
    <div className="w-full flex flex-col text-white">
      <h2 className="text-base font-medium mb-3">Selected Snacks</h2>

      {!hasItems ? (
        <p className="text-sm">You have not selected any snacks yet</p>
      ) : (
        <>
          <div className="flex flex-col gap-6 mt-2">
            {selectedFoods.map((item) => (
              <div
                key={item.id}
                className="w-full h-[48px] px-3 flex items-center justify-between border border-[#3B3B46] rounded-[4px]"
              >
                <div className="flex items-center gap-2 text-sm min-w-0">
                  <span className="truncate">{item.name}</span>
                  <span className="text-[#A7A7B5] text-xs whitespace-nowrap">
                    ₹{toNumber(item.price).toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button type="button" onClick={() => changeQuantity(item.id, -1)} className="cursor-pointer">
                    <Minus size={16} strokeWidth={2.5} />
                  </button>
                  <span className="min-w-[14px] text-center text-sm font-semibold">{item.count}</span>
                  <button type="button" onClick={() => changeQuantity(item.id, 1)} className="cursor-pointer">
                    <Plus size={16} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex items-center justify-between text-sm font-medium">
            <span>Total Payment:</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <span className="mt-2 text-[11px] font-medium">Tax Included</span>
        </>
      )}

      <button
        type="button"
        disabled={!hasItems}
        onClick={() => {
          onAddToCart?.(selectedFoods);
          continueToPayment(selectedFoods);
        }}
        className={`${hasItems ? "mt-[150px]" : "mt-[265px]"} w-full h-[48px] rounded-[2px] bg-gradient-to-b from-[#F6C744] to-[#D9A21B] text-black text-sm font-bold transition hover:brightness-95 cursor-pointer disabled:bg-none disabled:bg-[#7A7A89] disabled:text-[#3D3D4D] disabled:cursor-not-allowed`}
      >
        Add to Cart
      </button>

      <button
        type="button"
        onClick={() => {
          onSkip?.();
          continueToPayment([]);
        }}
        className="mt-2 w-full h-[48px] rounded-[2px] border-2 border-white bg-black text-white text-sm font-bold transition hover:bg-white/10 cursor-pointer"
      >
        Skip
      </button>
    </div>
  );
}