import { useEffect, useState } from "react";
import TicketCard from './MyTicketCard.jsx';
import OrderConfirmation from "../OrderConfirmation/OrderConfirmation.jsx";
import {
  getUpcomingTickets,
  getPastTickets,
} from "./ProfilePage_data.js";



const MyTickets = ({ setActivePage }) => {

  const [upcomingTickets, setUpcomingTickets] = useState([]);
  const [pastTickets, setPastTickets] = useState([]);
  const [isOrderConfirmationOpen, setIsOrderConfirmationOpen] = useState(false);


  useEffect(() => {

    getUpcomingTickets(setUpcomingTickets);
    getPastTickets(setPastTickets);

  }, []);

  const openOrderConfirmation = () => {
    setIsOrderConfirmationOpen(true);
  };

  const closeTicketFlow = () => {
    setIsOrderConfirmationOpen(false);
  };


  return (
    <div className="w-full min-h-screen bg-black text-white">

      {/* Upcoming Tickets */}

      <section>

        <h1 className="text-[1.2vw] font-bold mb-[3.2vh]">
          Upcoming Tickets And Orders
        </h1>

        <div className="w-full">

          {upcomingTickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onViewDetails={openOrderConfirmation}
            />
          ))}

        </div>

      </section>


      {/* Past Tickets */}

      <section className="mt-[6.5vh]">

        <h2 className="text-[1.2vw] font-bold mb-[3.2vh]">
          Past Tickets And Orders
        </h2>

        <div className="flex flex-col gap-[3.5vh]">

          {pastTickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onViewDetails={openOrderConfirmation}
            />
          ))}

        </div>

      </section>

      {isOrderConfirmationOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4" role="dialog" aria-modal="true">
          <div className="relative max-h-[92vh] w-full max-w-[1100px] overflow-y-auto rounded-xl bg-[#06060a] shadow-2xl">
            <button type="button" onClick={closeTicketFlow} aria-label="Close ticket details" className="absolute right-4 top-4 z-20 rounded-full bg-white/10 px-3 py-1 text-xl text-white hover:bg-white/20">×</button>
            <OrderConfirmation embedded onCancel={() => {
              closeTicketFlow();
              setActivePage("CancelRefund");
            }} />
          </div>
        </div>
      )}

    </div>
  );
};


export default MyTickets;