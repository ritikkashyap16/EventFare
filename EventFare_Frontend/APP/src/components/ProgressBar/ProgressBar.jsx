import { useEffect, useState } from "react";

const ProgressBar = ({ currentPage }) => {
  const pages = ["Seats", "Food & Drinks", "Payment", "Tickets"];

  const currentIndex = pages.indexOf(currentPage);

  const [maxReached, setMaxReached] = useState(currentIndex);

  useEffect(() => {
    setMaxReached((previous) => Math.max(previous, currentIndex));
  }, [currentIndex]);

  return (
    <div className="absolute left-[37vw] top-[24vh] w-[56vw]">
      <div className="flex w-full items-center">

        {pages.map((page, index) => {
          const isCompleted = index < maxReached;
          const isCurrent = index === currentIndex;
          const isUpcoming = index > maxReached;

          return (
            <div key={page} className="flex flex-1 items-center last:flex-none">

              {/* ================= LABEL + CIRCLE ================= */}

              <div className="flex flex-col items-center">

                <span className={`mb-[0.65vh] whitespace-nowrap text-[0.6vw] max-[768px]:text-[8px] transition-all duration-300 ${isCurrent ? "font-semibold text-yellow-300" : isCompleted ? "font-medium text-gray-300" : "font-medium text-gray-500"}`}>
                  {page}
                </span>

                {/* ================= CIRCLE ================= */}

                <div
                  className={`flex items-center justify-center rounded-full transition-all duration-300 ${isCurrent ? "h-[1.5vw] w-[1.5vw] min-h-[20px] min-w-[20px] shadow-[0_0_12px_rgba(255,255,0,0.65)]" : "h-[1vw] w-[1vw] min-h-[18px] min-w-[18px]"} ${isCompleted ? "bg-[#d6d6d0] shadow-[0_0_5px_rgba(220,220,210,0.3)]" : isUpcoming ? "bg-[#4b4b4b]" : ""}`}
                  style={isCurrent ? { background: "conic-gradient(from 220deg, #fff700, #ffff80, #ffd900, #fff700, #ffff3f, #fff700)" } : undefined}
                />

              </div>

              {/* ================= CONNECTING LINE ================= */}

              {index < pages.length - 1 && (
                <div className="relative mx-[0.55vw] mt-[2.5vh] h-[0.17vh] flex-1 overflow-hidden rounded-full bg-[#4b4b4b]">

                  <div
                    className={`absolute left-0 top-0 h-full rounded-full transition-all duration-500 ${index < maxReached ? "w-full bg-[#bfc0ba] shadow-[0_0_4px_rgba(210,210,200,0.35)]" : "w-0"}`}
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