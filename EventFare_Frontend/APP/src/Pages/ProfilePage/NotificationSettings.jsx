import { Bell, Mail, MessageSquare } from "lucide-react";
import { useSettings } from "./settingsData";

const NotificationSettings = () => {
  const { settings, toggleSetting } = useSettings();

  return (
    <section className="w-full rounded-[1rem] border border-[#2b2b34] bg-[#141418] px-[1.92vw] py-[2.24vh]">
      <div className="pb-[1.76vh] border-b border-[#29292f]">
        <div className="flex items-center gap-[0.64vw]">
          <Bell size={18} strokeWidth={2} className="text-[#f4f42f]" />
          <h2 className="text-[1.24rem] font-semibold tracking-[-0.02em]">Notification Settings</h2>
        </div>
        <p className="mt-[0.56vh] text-[0.8rem] text-[#85858d]">Control what communications you receive from Events Fare</p>
      </div>
      <div className="pt-[1.76vh]">
        <div className="flex items-center gap-[0.64vw] mb-[1.44vh]">
          <Mail size={15} strokeWidth={2} className="text-[#f4f42f]" />
          <h3 className="text-[0.92rem] font-medium">Email Notifications</h3>
        </div>
        <NotificationRow title="Promotional offers" description="Receive emails about discounts and new events." enabled={settings.emailPromotions} onClick={() => toggleSetting("emailPromotions")} />
        <NotificationRow title="Event Update & Reminders" description="Get alerts about your booked events." enabled={settings.eventUpdates} onClick={() => toggleSetting("eventUpdates")} />
        <NotificationRow title="System Alert" description="Important security and account notifications." enabled={settings.systemAlerts} onClick={() => toggleSetting("systemAlerts")} />
      </div>
      <div className="pt-[1.76vh]">
        <div className="flex items-center gap-[0.64vw] mb-[1.44vh]">
          <MessageSquare size={15} strokeWidth={2} className="text-[#f4f42f]" />
          <h3 className="text-[0.92rem] font-medium">SMS Notification</h3>
        </div>
        <NotificationRow title="Event Reminders" description="Get timely reminders for upcoming events via SMS." enabled={settings.smsReminders} onClick={() => toggleSetting("smsReminders")} />
        <NotificationRow title="Promotional offers" description="Get SMS about discounts and new events." enabled={settings.smsPromotions} onClick={() => toggleSetting("smsPromotions")} last />
      </div>
    </section>
  );
};

const NotificationRow = ({ title, description, enabled, onClick, last = false }) => {
  return (
    <div className={`flex items-center justify-between min-h-[8.16vh] py-[1.44vh] ${!last ? "border-b border-[#29292f]" : ""}`}>
      <div className="pr-[1.6vw]">
        <h4 className="text-[0.8rem] font-medium text-[#f0f0f2]">{title}</h4>
        <p className="mt-[0.64vh] text-[0.78rem] text-[#808087]">{description}</p>
      </div>
      <button type="button" onClick={onClick} aria-label={`Toggle ${title}`} className={`relative flex-shrink-0 w-[3.28rem] h-[1.72rem] rounded-full transition-all duration-200 ${enabled ? "bg-[#f4f42f]" : "bg-[#4b4b5d]"}`}>
        <span className={`absolute top-[0.16rem] w-[1.4rem] h-[1.4rem] rounded-full shadow-sm transition-all duration-200 ${enabled ? "right-[0.16rem] bg-[#111116]" : "left-[0.16rem] bg-[#f5f5f7]"}`} />
      </button>
    </div>
  );
};

export default NotificationSettings;