import NotificationSettings from "./NotificationSettings";
import PrivacySettings from "./PrivacySettings";

const SettingsPage = () => {
  return (
    <main className="w-full min-h-screen bg-transparent  py-[2vh] text-white">
      <div className="w-full max-w-[100%] mx-auto space-y-[1.8vh]">
        <NotificationSettings />
        <PrivacySettings />
      </div>
    </main>
  );
};

export default SettingsPage;