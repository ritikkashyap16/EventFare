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
        <main className="mx-auto w-[95vw] max-w-[1232px] flex flex-col gap-10 py-0 pb-24 lg:flex-row lg:items-start lg:gap-[130px]">
            <MovieDetailsCard />
          <div className="flex-1 min-w-0">
            <PaymentData />
          </div>
        </main>
        <Footer />
      </TicketPage>
    </div>
  );
};

export default TicketSuccessfulPage;
