import HomePageContent from "./HomePageContent";
import HomePageProvider from "./HomePageProvider";
import Navbar from "../../components/Navbar/Navbar";
const HomePage = () => {
  return (
    <div className="min-h-screen bg-black text-white">
        <Navbar/>
      <HomePageProvider>
        <HomePageContent />
      </HomePageProvider>
    </div>
  );
};

export default HomePage;
