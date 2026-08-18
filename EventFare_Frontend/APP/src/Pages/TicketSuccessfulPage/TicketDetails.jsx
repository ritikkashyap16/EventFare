export default function TicketDetails({ data, movie, formattedDate }) {
  const ticketType = movie.ticketType || {};
  const foodAndDrinks = data.transaction.foodAndDrinks || [];
  const customer = data.customer || {};
  const actions = data.actions || {};

  const ticketTypeText = [
    ticketType.adults > 0 ? `${ticketType.adults} Adult${ticketType.adults > 1 ? "s" : ""}` : null,
    ticketType.senior > 0 ? `${ticketType.senior} Senior${ticketType.senior > 1 ? "s" : ""}` : null,
    ticketType.child > 0 ? `${ticketType.child} Child${ticketType.child > 1 ? "ren" : ""}` : null,
  ].filter(Boolean).join(", ");

  const foodText = foodAndDrinks.map((item) => `${item.item} ×${item.quantity}`).join(", ");

  return (
    <>
      {/* Divider */}

      {/* Details Section */}
      <div className="grid grid-cols-2 gap-[3.25vw] px-[2.6vw] py-[2.275vw]">

        {/* Item Details */}
        <div>
          <h2 className="m-0 mb-[1.82vw] text-[1.17vw] font-bold text-white">Item Details</h2>

          <div className="space-y-[0.878vw] text-[0.813vw]">
            <div className="flex">
              <span className="mr-[0.65vw] font-normal">Movie:</span>
              <span className="font-semibold">{movie.title}</span>
            </div>

            <div className="flex gap-[1.625vw]">
              <div>
                <span className="mr-[0.65vw] font-normal">Date:</span>
                <span className="font-semibold">{formattedDate}</span>
              </div>

              <div>
                <span className="mr-[0.65vw] font-normal">Time:</span>
                <span className="font-semibold">{movie.time}</span>
              </div>
            </div>

            <div className="flex">
              <span className="mr-[0.65vw] font-normal">Seats:</span>
              <span className="font-semibold">{movie.seats.join(", ")}</span>
            </div>

            <div className="flex">
              <span className="mr-[0.65vw] font-normal">Ticket type:</span>
              <span className="font-semibold">
                {ticketTypeText || "N/A"}{" "}
                {ticketType.priceUSD != null && <>- ${Number(ticketType.priceUSD).toFixed(2)}</>}
              </span>
            </div>

            {foodAndDrinks.length > 0 && (
              <div className="flex">
                <span className="mr-[0.65vw] font-normal">Food & Drinks:</span>
                <span className="font-semibold">
                  {foodText}
                  {data.transaction.foodTotalUSD != null && <> - ${Number(data.transaction.foodTotalUSD).toFixed(2)}</>}
                </span>
              </div>
            )}

            <div className="flex">
              <span className="mr-[0.65vw] font-normal">Total order:</span>
              <span className="font-semibold">${Number(data.transaction.orderTotalUSD || 0).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Customer Details */}
        <div>
          <h2 className="m-0 mb-[1.82vw] text-[1.17vw] font-bold text-white">Customer Details</h2>

          <div className="space-y-[0.878vw] text-[0.813vw]">
            <div className="flex">
              <span className="mr-[0.65vw] font-normal">Name:</span>
              <span className="font-semibold">{customer.name || "N/A"}</span>
            </div>

            <div className="flex">
              <span className="mr-[0.65vw] font-normal">Contact number:</span>
              <span className="font-semibold">{customer.contactNumber || "N/A"}</span>
            </div>

            <div className="flex">
              <span className="mr-[0.65vw] font-normal">Email Address:</span>
              <span className="font-semibold">{customer.email || "N/A"}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Divider */}

      {/* Action Buttons */}
      <div className="flex items-center gap-[15px] px-[2.6vw] py-[1.95vw] ">

        {actions.downloadTicket && (
          <button type="button" className="hover:cursor-pointer hover:bg-amber-200 flex w-[28%] h-[2.73vw] items-center justify-center gap-[0.65vw] rounded-[0.325vw] bg-[#ffff3f] text-[0.878vw] font-semibold text-black">
            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 21h14" />
              <path d="M5 17v4" />
              <path d="M19 17v4" />
            </svg>
            Download ticket
          </button>
        )}

        {actions.shareTicket && (
          <button type="button" className=" hover:cursor-pointer hover:bg-blend-darken  flex w-[28%] h-[2.73vw] items-center justify-center gap-[0.65vw] rounded-[0.325vw] border border-[#ffff3f] bg-black text-[0.878vw] font-semibold text-[#ffff3f]">
            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            Share ticket
          </button>
        )}

      </div>

      {/* Footer */}
      {data.footerMessage && (
        <div className="px-[2.6vw] pb-[2.275vw]">
          <p className="m-0 max-w-[35.75vw] text-[0.845vw] font-medium leading-[1.6] text-[#29c5c9]">{data.footerMessage}</p>
        </div>
      )}
    </>
  );
}