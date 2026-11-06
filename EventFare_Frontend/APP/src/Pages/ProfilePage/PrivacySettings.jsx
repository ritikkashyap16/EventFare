import { LockKeyhole } from "lucide-react";
import { generateDataExport, requestDataDeletion } from "./settingsData";
import ToggleSwitch from "./ToggleSwitch";

const PrivacySettings = ({ settings, toggleSetting }) => {
  const handleExport = async () => {
    await generateDataExport();
  };

  const handleDeletion = async () => {
    const confirmed = window.confirm(
      "This will request deletion of your personal data and cannot be undone. Continue?"
    );
    if (!confirmed) return;
    await requestDataDeletion();
  };

  return (
    <section className="w-full rounded-2xl border border-[#25252c] bg-[#141418] px-[25px] pb-[17px] pt-[26px]">
      <div className="border-b border-[#25252c] pb-4">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
          <LockKeyhole size={18} strokeWidth={2} className="text-[#fcfc65]" aria-hidden="true" />
          Privacy Settings
        </h2>
        <p className="mt-1.5 text-sm text-[#bcbcbc]">
          Control your data and how others see your activity.
        </p>
      </div>

      <div className="flex items-center justify-between gap-6 border-b border-[#25252c] py-[17px]">
        <div>
          <h3 className="text-sm font-semibold text-white">Location</h3>
          <p className="mt-[7px] text-sm text-[#bcbcbc]">
            Allow/deny use of location for suggestion nearby events.
          </p>
        </div>

        <ToggleSwitch
          enabled={settings.location}
          onClick={() => toggleSetting("location")}
          label="Location"
        />
      </div>

      <div className="pt-[17px]">
        <h3 className="text-base font-medium text-white">Data Retention &amp; Deletion</h3>
        <p className="mt-1 text-sm text-[#bcbcbc]">
          Information about our data retention policies and options to manage your personal data.
        </p>

        <ul className="mt-[26px] flex list-none flex-col gap-[26px] p-0">
          <Bullet>
            <p className="m-0 text-sm leading-6 text-[#bcbcbc]">
              <strong className="font-semibold text-white">Data Retention Period:</strong> We retain
              your personal data for as long as necessary to provide you with our services and for
              other essential purposes such as complying with legal obligations, resolving disputes,
              and enforcing our policies.
            </p>
          </Bullet>

          <Bullet>
            <p className="m-0 text-sm leading-6 text-[#bcbcbc]">
              <strong className="font-semibold text-white">Request Data Export:</strong> You can
              request a copy of your personal data stored with Events Fare. This request will
              include your profile information, transaction history, and consent preferences.
            </p>
            <button
              type="button"
              onClick={handleExport}
              className="mt-[5px] cursor-pointer border-0 bg-transparent p-0 text-sm font-medium text-[#fcfc65] hover:underline"
            >
              Generate Data Export
            </button>
          </Bullet>

          <Bullet>
            <p className="m-0 text-sm leading-6 text-[#bcbcbc]">
              <strong className="font-semibold text-white">Request Data Deletion:</strong> You can
              request the deletion of your personal data. Please note that this action is
              irreversible and may lead to the loss of access to your Events Fare account and past
              purchase records.
            </p>
            <button
              type="button"
              onClick={handleDeletion}
              className="mt-[5px] cursor-pointer border-0 bg-transparent p-0 text-sm font-medium text-[#ef4444] hover:underline"
            >
              Request Data Deletion
            </button>
          </Bullet>
        </ul>
      </div>
    </section>
  );
};

const Bullet = ({ children }) => (
  <li className="flex gap-2.5">
    <span aria-hidden="true" className="mt-[10px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#bcbcbc]" />
    <div>{children}</div>
  </li>
);

export default PrivacySettings;