import { MapPin } from "lucide-react";

export default  function TicketCard({ ticket }){
  return (
    <div className="w-[60vw] min-h-[14vh] bg-[#111116] border border-[#393941] rounded-[0.6vw] px-[1.6vw] py-[1.8vh] flex items-center">

      {/* Poster */}
      <div className="w-[5vw] h-[5vw] flex-shrink-0 overflow-hidden rounded-[0.4vw]">
        <img
          src={ticket.image}
          alt={ticket.title}
          className="w-full h-full object-cover"
        />
      </div>


      {/* Movie Information */}
      <div className="ml-[1.1vw] w-[24%] flex-shrink-0">

        <h3 className="text-white text-[1.25vw] font-semibold leading-tight">
          {ticket.title}
        </h3>

        <p className="text-[#f1f1f3] text-[0.9vw] font-medium mt-[1.2vh]">
          {ticket.date}
        </p>

      </div>


      {/* Location + Tickets */}
      <div className="flex-1 ml-[1.3vw]">

        <div className="flex items-center gap-[0.7vw]">

          <MapPin
            size="1.1vw"
            strokeWidth={2.5}
            className="text-white flex-shrink-0"
          />

          <p className="text-[#dedee3] text-[0.95vw] font-medium">
            {ticket.location}
          </p>

        </div>

        <p className="text-[#dedee3] text-[0.85vw] font-medium mt-[1vh] ml-[1.8vw]">
          {ticket.tickets}
        </p>

      </div>


      {/* View Details */}
      <div className="ml-[1.3vw] flex-shrink-0">

        <button
          onClick={() => console.log("View Details:", ticket)}
          className="w-[6.5vw] h-[4vh] rounded-[0.4vw] border-[0.12vw] border-white text-white text-[0.75vw] font-medium hover:bg-white hover:text-black transition-all duration-200"
        >
          View Details
        </button>

      </div>

    </div>
  );
};

