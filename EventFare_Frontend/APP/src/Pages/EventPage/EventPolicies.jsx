import { useContext, useState } from "react";
import { ChevronDown, ChevronUp, UserRound, ShieldCheck, Ban, Camera, Clock, Ticket, Info } from "./EventIcons.js";
import { EventContext } from "./EventPageProvider.jsx";

const policyIcons = { "Age Restriction": UserRound, "Security Check": ShieldCheck, "Prohibited Items": Ban, "Photography": Camera, "Photography & Recording": Camera, "Late Entry": Clock, "Ticket Policy": Ticket, "Cancellation & Refund": Ticket, "Entry Rules": Ticket };
export default function EventPolicies() {
  const { eventData } = useContext(EventContext);
  const [openPolicy, setOpenPolicy] = useState(null);
  const policies = eventData?.eventPolicies ?? [];
  return (
    <section className="bg-[#03040b] py-8 text-white sm:py-12">
      <div className="mx-auto w-[86%] max-w-[1440px]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#34343c] pb-3">
          <h2 className="text-xl font-semibold sm:text-2xl">Event Policy</h2>
          <p className="flex items-center gap-1 text-xs text-[#d3d338]"><Info size={13} /> Please read all policies before booking</p>
        </div>
        <div className="mt-5 grid items-start gap-3 sm:grid-cols-2">
          {policies.map((policy) => {
            const Icon = policyIcons[policy.title] ?? ShieldCheck;
            const isOpen = openPolicy === policy.id;
            return (
              <div key={policy.id} className="overflow-hidden rounded-md border border-[#2a2a33] bg-[#17171d]">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpenPolicy(isOpen ? null : policy.id)} className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold sm:text-sm">
                  <span className="flex items-center gap-3"><Icon size={16} className="shrink-0 text-[#d5d73e]" />{policy.title}</span>
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {isOpen && <p className="border-t border-[#303039] px-4 py-3 text-xs leading-relaxed text-[#a9a9b4]">{policy.description}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
