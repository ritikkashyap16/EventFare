import { useState } from "react";

const initialSettings = {
  emailPromotions: true,
  eventUpdates: true,
  systemAlerts: true,

  smsReminders: false,
  smsPromotions: false,

  location: false,
};


export const getSettings = async () => {
  return Promise.resolve(initialSettings);
};

export const saveSettings = async (updatedSettings) => {
  // Later replace this with your API request.

  console.log("Sending settings to backend:", updatedSettings);

  return Promise.resolve({
    success: true,
    data: updatedSettings,
  });
};

export const updateNotificationSettings = async (settings) => {
  console.log("Notification settings:", settings);

  return Promise.resolve({
    success: true,
    data: settings,
  });
};

export const updatePrivacySettings = async (settings) => {
  console.log("Privacy settings:", settings);

  return Promise.resolve({
    success: true,
    data: settings,
  });
};

export const generateDataExport = async () => {
  console.log("Generating user data export...");

  return Promise.resolve({
    success: true,
    message: "Data export generated successfully.",
  });
};

export const requestDataDeletion = async () => {
  console.log("Data deletion requested...");

  return Promise.resolve({
    success: true,
    message: "Data deletion request submitted.",
  });
};

export const useSettings = () => {
  const [settings, setSettings] = useState(initialSettings);

  const toggleSetting = async (settingName) => {
    const updatedSettings = {
      ...settings,
      [settingName]: !settings[settingName],
    };

    setSettings(updatedSettings);

    await saveSettings(updatedSettings);

    if (
      settingName === "emailPromotions" ||
      settingName === "eventUpdates" ||
      settingName === "systemAlerts" ||
      settingName === "smsReminders" ||
      settingName === "smsPromotions"
    ) {
      await updateNotificationSettings(updatedSettings);
    }

    if (settingName === "location") {
      await updatePrivacySettings(updatedSettings);
    }
  };

  return {
    settings,
    toggleSetting,
  };
};