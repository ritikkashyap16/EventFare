import { useContext } from "react";
import { ShieldCheck, getSafetyIcon } from "./EventIcons.js";
import { EventContext } from "./EventPageProvider.jsx";

export default function SafetySecurity() {
  const { eventData } = useContext(EventContext);
  const safetyMeasures = eventData?.safetyMeasures ?? [];
  const emergencyContacts = eventData?.emergencyContacts ?? {};
  const contacts = [
    { label: "Venue Security", value: emergencyContacts.venuewSecurty, color: "bg-red-500" },
    { label: "Medical Emergency", value: emergencyContacts.medicalEmergency, color: "bg-yellow-400" },
    { label: "Event Helpdesk", value: emergencyContacts.eventHelpDesk, color: "bg-yellow-400" },
  ];
  return (
    <section className="bg-[#03040b] py-9 text-white sm:py-12">
      <div className="mx-auto w-[86%] max-w-[1440px]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#34343c] pb-3">
          <h2 className="text-xl font-semibold sm:text-2xl">Security Measures</h2>
          <span className="flex items-center gap-1 text-xs text-[#d0d337]"><ShieldCheck size={14} /> Certified Safe Event</span>
        </div>
        <div className="mt-4 rounded-sm border-l-4 border-[#d6d52d] bg-[#17171d] px-4 py-3 text-xs leading-relaxed text-[#a6a6b1]">
          Gates open at 6:00 PM. Arrive early to allow time for security checks. Guests with prohibited items will not be given refunds. Cooperate with security personnel at all times.
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {safetyMeasures.map((measure, index) => {
            const Icon = getSafetyIcon(measure.title.trim());
            return (
              <div key={measure.id} className="min-h-[150px] rounded-md border border-[#292932] bg-[#17171d] p-4">
                <Icon size={20} className={index % 3 === 0 ? "text-red-500" : "text-[#d5d63d]"} />
                <h3 className="mt-3 text-sm font-semibold">{measure.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9b9ba7]">{measure.description}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {contacts.map((contact) => (
            <div key={contact.label} className="flex min-w-0 items-stretch gap-3 rounded-md border border-[#292932] bg-[#17171d] p-3">
              <div className={`w-1 shrink-0 rounded-full ${contact.color}`} />
              <div className="min-w-0"><p className="text-xs text-[#9b9ba7]">{contact.label}</p><p className="break-words text-sm font-semibold">{contact.value || "Not available"}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
