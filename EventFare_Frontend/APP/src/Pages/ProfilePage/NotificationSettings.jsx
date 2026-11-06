import { Bell, Mail, MessageSquare } from "lucide-react";
import ToggleSwitch from "./ToggleSwitch";

const NotificationSettings = ({ settings, toggleSetting }) => {
  return (
    <section className="w-full rounded-2xl border border-[#25252c] bg-[#141418] px-[25px] pb-2 pt-[26px]">
      <div className="border-b border-[#25252c] pb-4">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
          <Bell size={18} strokeWidth={2} className="text-[#fcfc65]" aria-hidden="true" />
          Notification Settings
        </h2>
        <p className="mt-1.5 text-sm text-[#bcbcbc]">
          Control what communications you receive from Events Fare
        </p>
      </div>

      <div className="pt-[17px]">
        <h3 className="mb-1 flex items-center gap-2 text-base font-medium text-white">
          <Mail size={14} strokeWidth={2} className="text-[#fcfc65]" aria-hidden="true" />
          Email Notifications
        </h3>

        <NotificationRow
          title="Promotional offers"
          description="Receive emails about discounts and new events."
          enabled={settings.emailPromotions}
          onClick={() => toggleSetting("emailPromotions")}
        />
        <NotificationRow
          title="Event Update & Reminders"
          description="Get alerts about your booked events."
          enabled={settings.eventUpdates}
          onClick={() => toggleSetting("eventUpdates")}
        />
        <NotificationRow
          title="System Alert"
          description="Important security and account notifications."
          enabled={settings.systemAlerts}
          onClick={() => toggleSetting("systemAlerts")}
        />
      </div>

      <div className="pt-[17px]">
        <h3 className="mb-1 flex items-center gap-2 text-base font-medium text-white">
          <MessageSquare size={14} strokeWidth={2} className="text-[#fcfc65]" aria-hidden="true" />
          SMS Notification
        </h3>

        <NotificationRow
          title="Event Reminders"
          description="Get timely reminders for upcoming events via SMS."
          enabled={settings.smsReminders}
          onClick={() => toggleSetting("smsReminders")}
        />
        <NotificationRow
          title="Promotional offers"
          description="Receive SMS about discounts and new events."
          enabled={settings.smsPromotions}
          onClick={() => toggleSetting("smsPromotions")}
          last
        />
      </div>
    </section>
  );
};

const NotificationRow = ({ title, description, enabled, onClick, last = false }) => (
  <div
    className={`flex items-center justify-between gap-6 py-[17px] ${
      last ? "" : "border-b border-[#25252c]"
    }`}
  >
    <div>
      <h4 className="text-sm font-semibold text-white">{title}</h4>
      <p className="mt-[7px] text-sm text-[#bcbcbc]">{description}</p>
    </div>

    <ToggleSwitch enabled={enabled} onClick={onClick} label={`${title}`} />
  </div>
);

export default NotificationSettings;