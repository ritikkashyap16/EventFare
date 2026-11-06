import Food_DrinksComponents from "./FoodDrinksProvider.jsx";
import MovieDetailsCard from './MovieDetailsCard.jsx'
import TopBackground from './FoodDrinksBackground.jsx'
import PriceCard from './PriceCard.jsx'
import FoodCard from './FoodCard.jsx'
import Navbar from "../../components/Navbar/Navbar.jsx";
import Footer from "../../components/Footer/Footer.jsx";
const Food_DrinksPageCaller = () => {
  return (
    <div className="bg-[#000109] min-h-screen w-full text-white">
      <Food_DrinksComponents    >
        <Navbar />
        <TopBackground />
        <main className="mx-auto w-[95vw] max-w-[1232px] flex flex-col gap-10 py-8 pb-24 lg:flex-row lg:items-start">
            <MovieDetailsCard />
          <div className="flex-1 min-w-0 lg:pl-[100px]">
            <FoodCard />
          </div>
          <div className="w-full lg:w-[245px] shrink-0">
            <PriceCard />
          </div>
        </main>
        <Footer />
      </Food_DrinksComponents>
    </div>
  );
};

export default Food_DrinksPageCaller;
