import EventPage from "./EventPageProvider.jsx";
import HeroSection from "./HeroSection.jsx";
import AboutTheEventSection from "./AboutTheEventSection.jsx";
import EventPageLocationSection from "./EventPageLocationSection.jsx";
import EventPolicies from "./EventPolicies.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";
import SecurityMeasures from "./SecurityMeasures.jsx";
import MovieRecommendationSection from "./MovieRecommendationSection.jsx";
import Footer from "../../components/Footer/Footer.jsx";

export default function EventPageCaller() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#03040b] text-white font-manrope">
      <EventPage>
        <div className="relative">
          <div className="absolute inset-x-0 top-0 z-50"><Navbar /></div>
          <HeroSection />
        </div>
        <main>
          <AboutTheEventSection />
          <EventPageLocationSection />
          <EventPolicies />
          <SecurityMeasures />
          <MovieRecommendationSection />
        </main>
        <Footer />
      </EventPage>
    </div>
  );
}
