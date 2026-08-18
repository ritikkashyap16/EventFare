import Food_DrinksComponents from "./FoodDrinksProvider.jsx";
import MovieDetailsCard from './MovieDetailsCard.jsx'
import TopBackground from './FoodDrinksBackground.jsx'
import PriceCard from './PriceCard.jsx'
import FoodCard from './FoodCard.jsx'
import Navbar from "../../components/Navbar/Navbar.jsx"; // change path according to your project
import Footer from "../../components/Footer/Footer.jsx";
const Food_DrinksPageCaller = () => {
  return (
    <div className="bg-[#000109] min-h-screen w-full text-white">
      <Food_DrinksComponents    >
        <Navbar />
        <TopBackground />
        <main className="mx-auto w-[95vw] max-w-[1500px] flex flex-col gap-10 px-4 py-8 lg:flex-row lg:items-start">
          <div className="w-fit">
            <MovieDetailsCard />
          </div>
          <div className="w-full lg:w-[66%]">
            <FoodCard />
          </div>
          <div className="w-full lg:w-[30%]">
            <PriceCard />
          </div>
        </main>
        <Footer />
      </Food_DrinksComponents>
    </div>
  );
};

export default Food_DrinksPageCaller;
