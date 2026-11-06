import { useEffect, useState } from "react";
import TicketCard from "./MyTicketCard.jsx";
import EmbeddedPage from "./EmbeddedPage.jsx";
import OrderConfirmation from "../OrderConfirmation/OrderConfirmation.jsx";
import { getUpcomingTickets, getPastTickets } from "./ProfilePage_data.js";

const MyTickets = ({ setActivePage }) => {
  const [upcomingTickets, setUpcomingTickets] = useState([]);
  const [pastTickets, setPastTickets] = useState([]);
  const [isOrderConfirmationOpen, setIsOrderConfirmationOpen] = useState(false);

  useEffect(() => {
    getUpcomingTickets(setUpcomingTickets);
    getPastTickets(setPastTickets);
  }, []);

  // Escape closes the ticket popup
  useEffect(() => {
    if (!isOrderConfirmationOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOrderConfirmationOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOrderConfirmationOpen]);

  const openOrderConfirmation = () => setIsOrderConfirmationOpen(true);
  const closeTicketFlow = () => setIsOrderConfirmationOpen(false);

  return (
    <div className="mx-auto w-full max-w-[899px] text-white">

      <section aria-labelledby="upcoming-heading">
        <h1 id="upcoming-heading" className="mb-8 text-xl font-bold">
          Upcoming Tickets And Orders
        </h1>

        <div className="flex flex-col gap-[29px]">
          {upcomingTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} onViewDetails={openOrderConfirmation} />
          ))}
        </div>
      </section>

      <section aria-labelledby="past-heading" className="mt-16">
        <h2 id="past-heading" className="mb-8 text-xl font-bold">
          Past Tickets And Orders
        </h2>

        <div className="flex flex-col gap-[29px]">
          {pastTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} onViewDetails={openOrderConfirmation} />
          ))}
        </div>
      </section>

      {isOrderConfirmationOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/35 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeTicketFlow();
          }}
        >
          <div className="relative max-h-[92vh] w-full max-w-[871px] overflow-y-auto rounded-md border border-[#25252c] bg-[#141418] shadow-2xl">
            <button
              type="button"
              onClick={closeTicketFlow}
              aria-label="Close ticket details"
              className="absolute right-3 top-3 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-white/10 text-xl leading-none text-white transition-colors hover:bg-white/20"
            >
              ×
            </button>

            <EmbeddedPage>
              <OrderConfirmation
                embedded
                onCancel={() => {
                  closeTicketFlow();
                  setActivePage("CancelRefund");
                }}
              />
            </EmbeddedPage>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTickets;