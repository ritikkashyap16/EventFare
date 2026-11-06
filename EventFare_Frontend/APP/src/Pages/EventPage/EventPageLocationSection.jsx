import { useContext } from "react";
import { EventContext } from "./EventPageProvider.jsx";
import { MapPin, Car, Accessibility, UtensilsCrossed, TrainFront, CalendarDays, Clock3, Users, Languages, Check, X } from "lucide-react";

export default function EventPageLocationSection() {
  const { eventData } = useContext(EventContext);
  if (!eventData) return null;
  const { venue } = eventData;
  const mapsUrl = venue?.location?.googleMapLink;
  const openMaps = () => {
    if (!mapsUrl) return;
    window.open(mapsUrl, "_blank", "noopener,noreferrer");
  };
  const facilities = [
    { icon: Car, label: "Parking", value: venue?.facilities?.parking },
    { icon: Accessibility, label: "Accessibility", value: venue?.facilities?.wheelchairAccessibility },
    { icon: UtensilsCrossed, label: "Food", value: venue?.facilities?.food },
    { icon: TrainFront, label: "Metro", value: venue?.facilities?.metroStation },
  ];
  return (
    <section className="bg-[#03040b] py-10 text-white sm:py-14">
      <div className="mx-auto w-[86%] max-w-[1440px]">
        <h2 className="border-b border-[#34343c] pb-3 text-xl font-semibold sm:text-2xl">Venue &amp; Location</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,2.1fr)_minmax(280px,0.9fr)]">
          <div className="relative min-h-[280px] overflow-hidden rounded-lg border border-[#22232a] bg-[#0c0d15] sm:min-h-[380px]">
            <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(#22232f 1px,transparent 1px),linear-gradient(90deg,#22232f 1px,transparent 1px)", backgroundSize: "70px 70px" }} />
            <div className="absolute left-[12%] top-[30%] h-3 w-[80%] bg-[#1b1c2a]" />
            <div className="absolute left-[40%] top-[5%] h-[90%] w-3 bg-[#1b1c2a]" />
            <div className="absolute left-[26%] top-[60%] h-3 w-[70%] bg-[#1b1c2a]" />
            <div className="absolute left-1/2 top-[38%] -translate-x-1/2 rounded-md border border-yellow-500/70 bg-[#453515] px-4 py-3 text-center text-xs text-yellow-200 shadow-lg">
              <MapPin size={18} className="mx-auto mb-1 text-yellow-400" />{venue?.name}
            </div>
            <div className="absolute bottom-4 left-4 rounded-md border border-white/10 bg-[#171820] px-3 py-2 text-xs text-gray-300">{venue?.facilities?.metroInstructions ?? "Nearby transit information"}</div>
          </div>
          <div className="flex flex-col rounded-lg border border-[#25252d] bg-[#17171d] p-4 sm:p-5">
            <h3 className="text-lg font-semibold">{venue?.name}</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#9a9aa6]">{venue?.address}</p>
            <div className="my-4 border-t border-[#303039]" />
            <div className="space-y-3">
              {facilities.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-2 text-xs">
                  <Icon size={15} className="mt-0.5 shrink-0 text-[#d0d534]" />
                  <span className="w-24 shrink-0 text-[#b8b8c2]">{label}</span>
                  <span className="min-w-0 flex-1 text-[#e4e4e8]">{value || "Not specified"}</span>
                  {value ? <Check size={14} className="shrink-0 text-green-500" /> : <X size={14} className="shrink-0 text-red-500" />}
                </div>
              ))}
            </div>
            <div className="my-4 border-t border-[#303039]" />
            <div className="space-y-2 text-xs text-[#b8b8c2]">
              <p className="flex items-center gap-2"><CalendarDays size={14} /> {eventData.date}</p>
              <p className="flex items-center gap-2"><Clock3 size={14} /> Show starts at {eventData.time}</p>
              <p className="flex items-center gap-2"><Users size={14} /> Age Limit: {eventData.ageLimit}</p>
              <p className="flex items-center gap-2"><Languages size={14} /> {eventData.language} · {eventData.genre}</p>
            </div>
            <button type="button" disabled={!mapsUrl} onClick={openMaps} className="mt-5 flex min-h-10 items-center justify-center gap-2 rounded-md bg-[#b92a28] px-3 text-xs font-semibold transition hover:bg-[#d13734] disabled:opacity-50"><MapPin size={15} /> Open in Maps</button>
          </div>
        </div>
      </div>
    </section>
  );
}
