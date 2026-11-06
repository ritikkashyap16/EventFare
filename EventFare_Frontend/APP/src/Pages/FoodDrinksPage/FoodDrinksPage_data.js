import chickenTaco from "../../assets/chickenTaco.png";
import burger from "../../assets/burger.png";
import fries from "../../assets/frenchfries.png";
import hotDog from "../../assets/hotdog.png";
import onionRings from "../../assets/onionrings.png";
import taco from "../../assets/taco.png";
import icedTea from "../../assets/icedtea.png";
import grapeSoda from "../../assets/grapesoda.png";
import iceCoffee from "../../assets/icecoffee.png";
import chocolateDrink from "../../assets/chocolatedrink.png";
import popcorn from "../../assets/popcorn.png";
import fanta from "../../assets/fanta.png";


export function getFoodItems(eventState, setBookingState) {
    const dummyFoodData = [
    { id: "food-1", foodImg: chickenTaco, name: "Chicken Taco", descr: "Grilled chicken with fresh veggies and sauce.", price: "7.00" },
    { id: "food-2", foodImg: burger, name: "Burger", descr: "Two juicy beef patties with cheese and lettuce.", price: "9.50" },
    { id: "food-3", foodImg: fries, name: "Fries", descr: "Crispy salted fries, served hot.", price: "5.00" },
    { id: "food-4", foodImg: hotDog, name: "Hot Dog", descr: "Grilled sausage in a soft bun with sauces.", price: "4.20" },
    { id: "food-5", foodImg: onionRings, name: "Onion Rings", descr: "Crispy golden onion rings with a crunchy coating.", price: "6.00" },
    { id: "food-6", foodImg: taco, name: "Taco", descr: "Crunchy taco shell with spiced filling.", price: "3.50" },
    { id: "food-7", foodImg: icedTea, name: "Iced Tea", descr: "Chilled black tea with a hint of lemon.", price: "6.50" },
    { id: "food-8", foodImg: grapeSoda, name: "Grape Soda", descr: "Refreshing fizzy grape drink.", price: "5.00" },
    { id: "food-9", foodImg: iceCoffee, name: "Ice Coffee", descr: "Bold cold brew served over ice.", price: "4.00" },
    { id: "food-10", foodImg: chocolateDrink, name: "Chocolate drink", descr: "Creamy, spiced chocolate drink served cold.", price: "4.20" },
    { id: "food-11", foodImg: popcorn, name: "Popcorn", descr: "Buttery cinema-style popcorn.", price: "7.00" },
    { id: "food-12", foodImg: fanta, name: "Fanta Orange", descr: "Fizzy orange drink, served chilled.", price: "5.20" },
  ];

  if (setBookingState) {
    setBookingState(prev => ({
      ...prev,
      Fooddata: dummyFoodData,
    }));
  }

  return dummyFoodData;
}


 
