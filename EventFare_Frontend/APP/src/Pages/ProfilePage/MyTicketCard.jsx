import { MapPin } from "lucide-react";

export default function MyTicketCard({ ticket, onViewDetails }) {
  return (
    <article className="flex flex-col items-start gap-4 rounded-lg border border-[#25252c] bg-[#141418] p-6 sm:flex-row sm:items-center sm:gap-6">
      
      <div className="flex w-full min-w-0 items-center gap-4 sm:w-[308px] sm:shrink-0">
        <img
          src={ticket.image}
          alt=""
          className="h-[72px] w-[72px] shrink-0 rounded object-cover"
        />
        <div className="min-w-0">
          <h3 className="m-0 truncate text-xl font-bold text-white">{ticket.title}</h3>
          <p className="mt-2 text-sm text-[#e5e5e8]">{ticket.date}</p>
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <p className="m-0 flex items-center gap-2 text-base font-medium text-[#d8d8dd]">
          <MapPin size={16} strokeWidth={2} className="shrink-0 text-[#fcfc65]" aria-hidden="true" />
          <span className="truncate">{ticket.location}</span>
        </p>
        <p className="mt-1 text-sm text-[#bcbcbc]">{ticket.tickets}</p>
      </div>

      <button
        type="button"
        onClick={() => onViewDetails(ticket)}
        className="h-8 shrink-0 cursor-pointer rounded-[4px] border border-[#bcbcc6] bg-transparent px-4 text-[13px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        View Details
      </button>
    </article>
  );
}