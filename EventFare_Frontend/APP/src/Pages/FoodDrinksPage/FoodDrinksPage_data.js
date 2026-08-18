import burgerImg from "../../assets/burger.png";
import ff from "../../assets/frenchfries.png";
import pop from "../../assets/popcorn.png";


export function getFoodItems(eventState, setBookingState) {
  // Dummy food data - no API endpoints available
  const dummyFoodData = [
    { id: "food-1", foodImg: burgerImg, name: "Cheese Burger", descr: "Juicy beef patty with melted cheese.", price: "5.99" },
    { id: "food-2", foodImg: ff, name: "French Fries", descr: "Crispy golden fries with salt.", price: "2.99" },
    { id: "food-3", foodImg: pop, name: "Butter Popcorn", descr: "Freshly popped corn with butter.", price: "3.49" },
    { id: "food-4", foodImg: burgerImg, name: "Veggie Burger", descr: "Grilled veggie patty with lettuce.", price: "6.49" },
    { id: "food-5", foodImg: ff, name: "Curly Fries", descr: "Seasoned curly fries.", price: "3.29" },
    { id: "food-6", foodImg: pop, name: "Caramel Popcorn", descr: "Sweet caramel-coated popcorn.", price: "4.49" },
    { id: "food-7", foodImg: burgerImg, name: "Chicken Burger", descr: "Crispy chicken fillet with mayo.", price: "6.99" },
    { id: "food-8", foodImg: ff, name: "Cheese Fries", descr: "Fries topped with melted cheese.", price: "3.99" },
    { id: "food-9", foodImg: pop, name: "Spicy Popcorn", descr: "Popcorn with chili seasoning.", price: "3.79" },
    { id: "food-10", foodImg: burgerImg, name: "Double Burger", descr: "Two patties stacked high.", price: "8.49" },
    { id: "food-11", foodImg: ff, name: "Waffle Fries", descr: "Crispy waffle-cut fries.", price: "3.59" },
    { id: "food-12", foodImg: pop, name: "Salted Popcorn", descr: "Classic salted popcorn.", price: "2.99" },
    { id: "food-13", foodImg: burgerImg, name: "BBQ Burger", descr: "Smoky BBQ sauce with beef patty.", price: "7.49" },
    { id: "food-14", foodImg: ff, name: "Loaded Fries", descr: "Fries with cheese, bacon, and ranch.", price: "5.49" },
    { id: "food-15", foodImg: pop, name: "Cheese Popcorn", descr: "Popcorn coated with cheese powder.", price: "3.99" },
    { id: "food-16", foodImg: burgerImg, name: "Fish Burger", descr: "Crispy fish fillet with tartar sauce.", price: "6.99" },
    { id: "food-17", foodImg: ff, name: "Sweet Potato Fries", descr: "Baked sweet potato fries.", price: "4.29" },
    { id: "food-18", foodImg: pop, name: "Honey Popcorn", descr: "Popcorn drizzled with honey.", price: "4.19" },
    { id: "food-19", foodImg: burgerImg, name: "Mushroom Burger", descr: "Beef patty with sautéed mushrooms.", price: "7.29" },
    { id: "food-20", foodImg: ff, name: "Garlic Fries", descr: "Fries tossed with garlic and herbs.", price: "3.89" },
    { id: "food-21", foodImg: pop, name: "Chocolate Popcorn", descr: "Popcorn drizzled with chocolate.", price: "4.59" },
    { id: "food-22", foodImg: burgerImg, name: "Spicy Burger", descr: "Beef patty with jalapeños.", price: "7.49" },
    { id: "food-23", foodImg: ff, name: "Chili Fries", descr: "Fries topped with chili and cheese.", price: "5.99" },
    { id: "food-24", foodImg: pop, name: "Cinnamon Popcorn", descr: "Popcorn dusted with cinnamon sugar.", price: "3.99" },
    { id: "food-25", foodImg: burgerImg, name: "Classic Burger", descr: "Simple beef patty with ketchup.", price: "5.49" },
  ];

  // Update state with loaded food items
  if (setBookingState) {
    setBookingState(prev => ({
      ...prev,
      Fooddata: dummyFoodData,
    }));
  }

  return dummyFoodData;
}


 
