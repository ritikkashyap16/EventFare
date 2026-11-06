import HomePageContent from "./HomePageContent";
import HomePageProvider from "./HomePageProvider";
import Navbar from "../../components/Navbar/Navbar";
import AIAssistant from "./AIAssistant";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <HomePageProvider>
        <HomePageContent />
      </HomePageProvider>
      <AIAssistant />
    </div>
  );
};

export default HomePage;