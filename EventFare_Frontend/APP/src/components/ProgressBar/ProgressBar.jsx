const ProgressBar = ({ currentPage, className = "" }) => {
  const pages = ["Seats", "Food & Drinks", "Payment", "Tickets"];
  const currentIndex = pages.indexOf(currentPage);

  return (
    <div className={`absolute left-[37vw] top-[24vh] w-[56vw] ${className}`}>
      <div className="flex w-full items-center">
        {pages.map((page, index) => {
          
          const isReached = index <= currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <div key={page} className="flex flex-1 items-center last:flex-none">
              
              <div className="flex flex-col items-center">
                <span
                  className={`mb-[0.65vh] whitespace-nowrap text-[0.6vw] max-[768px]:text-[8px] transition-all duration-300 ${
                    isReached ? "font-semibold text-[#FFFF00]" : "font-medium text-gray-500"
                  }`}
                >
                  {page}
                </span>

                <div
                  className={`rounded-full transition-all duration-300 h-[1vw] w-[1vw] min-h-[18px] min-w-[18px] ${
                    isReached ? "bg-[#FFFF00]" : "bg-[#4b4b4b]"
                  } ${isCurrent ? "shadow-[0_0_12px_rgba(255,255,0,0.65)]" : ""}`}
                />
              </div>

              {index < pages.length - 1 && (
                <div className="relative mx-[0.55vw] mt-[2.5vh] h-[0.17vh] min-h-[2px] flex-1 overflow-hidden rounded-full bg-[#4b4b4b]">
                  <div
                    className={`absolute left-0 top-0 h-full rounded-full bg-[#FFFF00] transition-all duration-500 ${
                      index < currentIndex ? "w-full" : "w-0"
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;