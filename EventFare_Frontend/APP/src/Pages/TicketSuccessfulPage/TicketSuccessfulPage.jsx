import TicketPage from "./TicketBookingProvider.jsx";
import MovieDetailsCard from './MovieDetailsCard.jsx';
import Navbar from "../../components/Navbar/Navbar.jsx"; // adjust path if needed
import Footer from "../../components/Footer/Footer.jsx";
import PaymentData from "./TicketCard.jsx"
import Topimg from './TicketSuccessfulBackground.jsx'
const TicketSuccessfulPage = () => {
  return (
    <div className="bg-[#000109] min-h-screen w-full text-white">
      <TicketPage>
        <Navbar />
        <Topimg/>
        <main className="mx-auto w-[95vw] h-fit flex flex-col gap-10 px-4  lg:flex-row lg:items-start ml-[3vw]">
          <div className="w-fit h-fit">
            <MovieDetailsCard />
          </div>
          <div className="w-fit h-fit">
            <PaymentData />
          </div>
        </main>
        <Footer />
      </TicketPage>
    </div>
  );
};

export default TicketSuccessfulPage;
