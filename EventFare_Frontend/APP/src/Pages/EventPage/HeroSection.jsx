import { useContext } from "react";
import { EventContext } from "./EventPageProvider.jsx";

export default function HeroSection() {
  const { eventData } = useContext(EventContext);

  const [backgroundImg, leftImg, rightImg] = eventData.bannerImages;

  return (
    <section className="relative w-[100vw] h-[90vh] overflow-hidden">

      {/* Background */}
      <img
  src={backgroundImg}
  alt=""
  className="absolute inset-0 w-full h-full object-center grayscale brightness-100"
/>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center">

        {/* Common container so title aligns with left image */}
        <div className="w-[87%] mx-auto">

          {/* Event Name */}
          <h1 className="text-[5.5vh] font-semibold text-white mb-[-10%] font-manrope">
            {eventData.eventName}
          </h1>

          {/* Images */}
          <div className="relative top-[40%] flex justify-between items-center gap-6 h-[65vh] overflow-hidden">

            {/* Left Image (30% visible) */}
            <div className="relative   w-[27vw] h-full overflow-hidden ">
              <img
                src={leftImg}
                alt=""
                className="absolute  w-full h-full object-cover rounded-[5px] bg-black/50"
              />
              <div className="absolute inset-0 bg-black/20 rounded-[3px]"></div>
            </div>

            {/* Right Image (50% visible) */}
            <div className="relative w-[70vw] h-full overflow-hidden">
              <img
                src={rightImg}
                alt=""
                className="absolute  w-full h-full object-cover rounded-[5px] bg-black/50"
              />
              <div className="absolute inset-0 bg-black/20 rounded-[3px]"></div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
