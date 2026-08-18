import { LockKeyhole } from "lucide-react";
import { useSettings, generateDataExport, requestDataDeletion } from "./settingsData";

const PrivacySettings = () => {
  const { settings, toggleSetting } = useSettings();

  const handleExport = async () => {
    await generateDataExport();
  };

  const handleDeletion = async () => {
    await requestDataDeletion();
  };

  return (
    <section className="w-full rounded-[1rem] border border-[#2b2b34] bg-[#141418] px-[1.92vw] py-[2.24vh]">
      <div className="pb-[1.76vh] border-b border-[#29292f]">
        <div className="flex items-center gap-[0.64vw]">
          <LockKeyhole size={18} strokeWidth={2} className="text-[#f4f42f]" />
          <h2 className="text-[1.24rem] font-semibold tracking-[-0.02em]">Privacy Settings</h2>
        </div>
        <p className="mt-[0.56vh] text-[0.8rem] text-[#85858d]">Control your data and how others see your activity.</p>
      </div>
      <div className="flex items-center justify-between min-h-[7.6vh] py-[1.44vh] border-b border-[#29292f]">
        <div className="pr-[1.6vw]">
          <h3 className="text-[0.8rem] font-medium text-[#f0f0f2]">Location</h3>
          <p className="mt-[0.64vh] text-[0.78rem] text-[#808087]">Allow/deny use of location for suggestion nearby events.</p>
        </div>
        <button type="button" onClick={() => toggleSetting("location")} className={`relative flex-shrink-0 w-[3.28rem] h-[1.72rem] rounded-full transition-all duration-200 ${settings.location ? "bg-[#f4f42f]" : "bg-[#4b4b5d]"}`}>
          <span className={`absolute top-[0.16rem] w-[1.4rem] h-[1.4rem] rounded-full shadow-sm transition-all duration-200 ${settings.location ? "right-[0.16rem] bg-[#111116]" : "left-[0.16rem] bg-[#f5f5f7]"}`} />
        </button>
      </div>
      <div className="pt-[1.76vh]">
        <h3 className="text-[0.92rem] font-medium">Data Retention & Deletion</h3>
        <p className="mt-[0.56vh] text-[0.78rem] text-[#85858d]">Information about our data retention policies and options to manage your personal data.</p>
        <div className="flex gap-[0.72vw] mt-[2.4vh]">
          <span className="text-[#85858d] text-[0.88rem]">•</span>
          <p className="text-[0.78rem] leading-[1.8] text-[#85858d]"><span className="font-medium text-[#eeeeef]">Data Retention Period:</span>{" "}We retain your personal data for as long as necessary to provide you with our services and for other essential purposes such as complying with legal obligations, resolving disputes, and enforcing our policies.</p>
        </div>
        <div className="flex gap-[0.72vw] mt-[2.16vh]">
          <span className="text-[#85858d] text-[0.88rem]">•</span>
          <div>
            <p className="text-[0.78rem] leading-[1.8] text-[#85858d]"><span className="font-medium text-[#eeeeef]">Request Data Export:</span>{" "}You can request a copy of your personal data stored with Events Fare. This request will include your profile information, transaction history, and consent preferences.</p>
            <button type="button" onClick={handleExport} className="mt-[0.32vh] text-[#f4f42f] text-[0.8rem] font-medium hover:underline">Generate Data Export</button>
          </div>
        </div>
        <div className="flex gap-[0.72vw] mt-[2.16vh]">
          <span className="text-[#85858d] text-[0.88rem]">•</span>
          <div>
            <p className="text-[0.78rem] leading-[1.8] text-[#85858d]"><span className="font-medium text-[#eeeeef]">Request Data Deletion:</span>{" "}You can request the deletion of your personal data. Please note that this action is irreversible and may lead to the loss of access to your Events Fare account and past purchase records.</p>
            <button type="button" onClick={handleDeletion} className="mt-[0.32vh] text-[#ff3d3d] text-[0.8rem] font-medium hover:underline">Request Data Deletion</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacySettings;