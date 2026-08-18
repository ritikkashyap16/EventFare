import { useContext } from "react";
import { ShieldCheck, getSafetyIcon } from "./EventIcons.js";
import { EventContext } from "./EventPageProvider.jsx";

export default function SafetySecurity() {
  const { eventData } = useContext(EventContext);

  const safetyMeasures = eventData.safetyMeasures || [];
  const emergencyContacts = eventData.emergencyContacts || {};

  return (
    <section className="w-[87vw] m-auto py-12">

      {/* Heading */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-white">
          Safety & Security
        </h2>

        <div className="flex items-center gap-2">
          <ShieldCheck size={20} className="text-green-400" />
          <span className="text-sm font-medium text-white">
            Industry Certified
          </span>
        </div>
      </div>

      <hr className="text-gray-600 h-3 mb-5" />

      {/* Security Banner */}
      <div className="flex items-start gap-4 rounded-l border border-gray-700 bg-[#141418] p-3 mb-8 h-fit border-l-yellow-400 border-l-[6px]">
        <ShieldCheck size={36} className="text-red-500 flex-shrink-0 mt-1" />

        <p className="text-gray-300">
          This venue follows industry-standard security protocols to ensure a
          safe and secure experience for all attendees. Security personnel are
          available throughout the event to assist visitors and respond to
          emergencies.
        </p>
      </div>

      {/* Safety Cards */}
      <div className="grid grid-cols-3 gap-5 mb-8">
        {safetyMeasures.map((measure) => {
          const Icon = getSafetyIcon(measure.title);

          return (
            <div
              key={measure.id}
              className="rounded-xl border border-gray-700 bg-[#141418] p-10 max-h-[40vh]"
            >
              <div className="flex items-center gap-3 mb-4">
                <Icon
                  size={22}
                  className={
                    measure.id <= 2
                      ? "text-red-500"
                      : measure.id <= 4
                      ? "text-yellow-400"
                      : "text-blue-400"
                  }
                />

                <h3 className="text-white font-semibold">
                  {measure.title}
                </h3>
              </div>

              <p className="text-gray-400 text-sm leading-6">
                {measure.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Emergency Contacts */}
      <div className="grid grid-cols-3 gap-8">

        {/* Venue Security */}
        <div className="flex items-center gap-5 rounded-l border border-gray-700 bg-[#141418] px-5 py-2 h-fit">
          <div className="w-1.5 self-stretch rounded-xl bg-red-500"></div>

          <div>
            <p className="text-gray-400 text-sm">
              Venue Security
            </p>

            <p className="text-white text-lg font-semibold">
              {emergencyContacts.venuewSecurty}
            </p>
          </div>
        </div>

        {/* Event Help Desk */}
        <div className="flex items-center gap-5 rounded-l border border-gray-700 bg-[#141418] px-5 py-2 h-fit">
          <div className="w-1.5 self-stretch rounded-xl bg-yellow-400"></div>

          <div>
            <p className="text-gray-400 text-sm">
              Event Help Desk
            </p>

            <p className="text-white text-lg font-semibold">
              {emergencyContacts.eventHelpDesk}
            </p>
          </div>
        </div>

        {/* Medical Emergency */}
        <div className="flex items-center gap-5 rounded-l border border-gray-700 bg-[#141418] px-5 py-2 h-fit">
          <div className="w-1.5 self-stretch rounded-xl bg-blue-500"></div>

          <div>
            <p className="text-gray-400 text-sm">
              Medical Emergency
            </p>

            <p className="text-white text-lg font-semibold">
              {emergencyContacts.medicalEmergency}
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}
