import { useContext } from "react";
import { Play } from "lucide-react";
import { EventContext } from "./EventPageProvider.jsx";

export default function HeroSection() {
  const { eventData } = useContext(EventContext);
  if (!eventData) return null;
  const [backgroundImg, leftImg, rightImg] = eventData.bannerImages ?? [];

  return (
    <section className="relative isolate overflow-hidden bg-[#090a0f] pt-24 sm:pt-28 lg:pt-32">
      <img src={backgroundImg} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-center grayscale" />
      <div className="absolute inset-0 -z-10 bg-black/70" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-[#03040b] to-transparent" />
      <div className="mx-auto w-[86%] max-w-[1440px] pb-0">
        <h1 className="mb-5 text-xl font-bold uppercase leading-tight tracking-tight sm:text-2xl lg:text-[32px]">
          {eventData.eventName}
        </h1>
        <div className="grid h-[220px] grid-cols-[29%_1fr] gap-2 sm:h-[340px] sm:gap-3 lg:h-[420px] lg:gap-4">
          <div className="overflow-hidden rounded-t-md bg-[#171717]">
            <img src={leftImg} alt={`${eventData.eventName} poster`} className="h-full w-full object-cover object-center" />
          </div>
          <div className="relative overflow-hidden rounded-t-md bg-[#171717]">
            <img src={rightImg} alt={`${eventData.eventName} trailer preview`} className="h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute inset-0 flex items-center justify-center" aria-label="Trailer preview">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-black/40 sm:h-16 sm:w-16">
                <Play size={24} fill="white" className="ml-1 text-white" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
