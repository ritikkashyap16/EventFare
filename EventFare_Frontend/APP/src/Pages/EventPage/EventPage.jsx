import EventPage from "./EventPageProvider.jsx";
import HeroSection from "./HeroSection.jsx";
import AboutTheEventSection from './AboutTheEventSection.jsx'
import EventPageLocationSection from "./EventPageLocationSection.jsx";
import EventPolicies from "./EventPolicies.jsx";
import Navbar from '../../components/Navbar/Navbar.jsx'
import SecurityMeasures from "./SecurityMeasures.jsx";
import MovieRecommendationSection from "./MovieRecommendationSection.jsx";
import Footer from '../../components/Footer/Footer.jsx'

const EventPageCaller=()=>{
    return(
        <div className="bg-[#000109] w-[100vw] h-fit no-scrollbar ">
        <EventPage>
            <Navbar/>
            <HeroSection/>
            <AboutTheEventSection/>
            <EventPageLocationSection/>
            <EventPolicies/>
             <SecurityMeasures/>
            <MovieRecommendationSection/>
            <Footer/>
        </EventPage>
        </div>
    )
}
export default EventPageCaller;


