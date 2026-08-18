import React, { useEffect, useState } from "react";
import TicketCard from './MyTicketCard.jsx'
import {
  getUpcomingTickets,
  getPastTickets,
} from "./ProfilePage_data.js";



const MyTickets = () => {

  const [upcomingTickets, setUpcomingTickets] = useState([]);
  const [pastTickets, setPastTickets] = useState([]);


  useEffect(() => {

    getUpcomingTickets(setUpcomingTickets);
    getPastTickets(setPastTickets);

  }, []);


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
            />
          ))}

        </div>

      </section>

    </div>
  );
};


export default MyTickets;