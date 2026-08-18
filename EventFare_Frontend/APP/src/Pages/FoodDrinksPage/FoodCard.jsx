import { useContext, useState } from "react";
import { BookingContext } from "./FoodDrinksProvider.jsx";
import FoodCard from "./FoodItems.jsx";

const FoodDrinks = () => {

  const { bookingState } = useContext(BookingContext);
  const [currentPage, setCurrentPage] = useState(0);

  const foodData = bookingState?.Fooddata || [];
  const itemsPerPage = 12;
  
  // Calculate pagination
  const totalPages = Math.ceil(foodData.length / itemsPerPage);
  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = foodData.slice(startIndex, endIndex);

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (

    <div className="w-full px-[3vw] py-[3vh] mt-[-6.5vh] ml-[-2vw]">

      {/* ================= FOOD GRID ================= */}

      <div className="grid grid-cols-3 gap-[1.5vw] ">

        {currentItems.map((food, index) => (

          <FoodCard
            key={food.id}

            id={food.id}

            img={food.foodImg}

            name={food.name}

            desc={food.descr}

            price={food.price}
          />

        ))}

      </div>

      {/* ================= PAGINATION ================= */}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-9">
          <button
            onClick={handlePrevious}
            disabled={currentPage === 0}
            className="px-6 py-2 bg-transparent border hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-white font-semibold transition"
          >
            Previous
          </button>

          <span className="text-white font-semibold">
            Page {currentPage + 1} of {totalPages}
          </span>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages - 1}
            className="px-6 py-2 bg-yellow-300 text-black hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold transition"
          >
            Next
          </button>
        </div>
      )}

    </div>

  );
};

export default FoodDrinks;
