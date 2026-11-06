import NotificationSettings from "./NotificationSettings";
import PrivacySettings from "./PrivacySettings";
import { useSettings } from "./settingsData";

const SettingsPage = () => {
  // One shared state for both cards, so a save always sends every setting
  const { settings, toggleSetting } = useSettings();

  return (
    <div className="flex w-full flex-col gap-4 text-white">
      <NotificationSettings settings={settings} toggleSetting={toggleSetting} />
      <PrivacySettings settings={settings} toggleSetting={toggleSetting} />
    </div>
  );
};

export default SettingsPage;