import { Download, Share2 } from "lucide-react";

const Row = ({ label, children }) => (
  <div className="flex flex-wrap text-[14px] leading-[1.35]">
    <span className="mr-2 font-semibold">{label}</span>
    <span className="font-normal">{children}</span>
  </div>
);

export default function TicketDetails({ data, movie, formattedDate }) {
  const ticketType = movie.ticketType || {};
  const foodAndDrinks = data.transaction.foodAndDrinks || [];
  const customer = data.customer || {};
  const actions = data.actions || {};

  const ticketTypeText = [
    ticketType.adults > 0 ? `${ticketType.adults} Adult${ticketType.adults > 1 ? "s" : ""}` : null,
    ticketType.senior > 0 ? `${ticketType.senior} Senior${ticketType.senior > 1 ? "s" : ""}` : null,
    ticketType.child > 0 ? `${ticketType.child} Child${ticketType.child > 1 ? "ren" : ""}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  const foodText = foodAndDrinks.map((item) => `${item.item} ×${item.quantity}`).join(", ");

  return (
    <>
     
      <div className="mt-8 grid grid-cols-[415px_1fr]">
        <div>
          <h2 className="m-0 mb-5 text-[20px] font-medium text-white">Item Details:</h2>

          <div className="flex flex-col gap-[7px]">
            <Row label="Movie:">{movie.title}</Row>
            <Row label="Date:">
              {formattedDate} <span className="mx-1">|</span> {movie.time}
            </Row>
            <Row label="Seats:">{(movie.seats || []).join(", ")}</Row>
            <Row label="Ticket type:">{ticketTypeText || "N/A"}</Row>
            {foodAndDrinks.length > 0 && <Row label="Food & Drinks:">{foodText}</Row>}
            <Row label="Total order:">₹ {Number(data.transaction.orderTotalUSD || 0).toFixed(2)}</Row>
          </div>
        </div>

        <div>
          <h2 className="m-0 mb-5 text-[20px] font-medium text-white">Customer Details:</h2>

          <div className="flex flex-col gap-[7px]">
            <Row label="Name:">{customer.name || "N/A"}</Row>
            <Row label="Contact number:">{customer.contactNumber || "N/A"}</Row>
            <Row label="Email Address:">{customer.email || "N/A"}</Row>
          </div>
        </div>
      </div>

      <div className="mt-10 flex items-center gap-4">
        {actions.downloadTicket && (
          <button
            type="button"
            className="flex h-[48px] w-[265px] cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-gradient-to-b from-[#F6C744] to-[#D9A21B] text-[14px] font-bold text-black transition hover:brightness-95"
          >
            <Download size={18} strokeWidth={2} />
            Download ticket
          </button>
        )}

        {actions.shareTicket && (
          <button
            type="button"
            className="flex h-[48px] w-[265px] cursor-pointer items-center justify-center gap-2 rounded-[2px] border-2 border-white bg-black text-[14px] font-bold text-white transition hover:bg-white/10"
          >
            <Share2 size={18} strokeWidth={2} />
            Share ticket
          </button>
        )}
      </div>

      {data.footerMessage && (
        <p className="mt-4 mb-0 max-w-[420px] text-[13px] font-medium leading-[1.45] text-[#FFFF00]">
          {data.footerMessage}
        </p>
      )}
    </>
  );
}