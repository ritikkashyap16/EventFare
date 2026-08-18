import SeatBookingPage from "./SeatBookingProvider.jsx";
import EventDetails from './EventDetailsCard.jsx'
import TopBackground from './SeatSelectionBackground.jsx'
import Seats from './Seats.jsx'
import Navbar from "../../components/Navbar/Navbar.jsx"; // change path according to your project
import Footer from "../../components/Footer/Footer.jsx";
const SeatBookingPageCaller = () => {
  return (
    <div className="bg-[#000109] min-h-screen w-full text-white">
      <SeatBookingPage>
        <Navbar />
        <TopBackground />
        <main className="mx-auto w-[95vw] max-w-[1500px] h-[130vh] flex flex-col gap-10 px-4 py-8 lg:flex-row lg:items-start">
          <div className="w-fit">
            <EventDetails />
          </div>
          <div className="w-full lg:w-[66%]">
            <Seats />
          </div>
        </main>
        <Footer />
      </SeatBookingPage>
    </div>
  );
};

export default SeatBookingPageCaller;
