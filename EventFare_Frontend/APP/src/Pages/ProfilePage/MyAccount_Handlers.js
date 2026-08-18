import {
  updateProfile,
  updatePersonalInformation,
  manageTwoFactorAuthentication,
  changePassword,
  editProfile,
  sendDummyOtp,
  getDummyOtp,
} from "./ProfilePage_data.js";

export const handleEditProfile = async ({
  accountData,
  setEditing,
  setMessage,
}) => {
  const response = await editProfile(accountData);

  if (response.success) {
    setEditing((prev) => !prev);
    setMessage(response.message);
  }
};

export const handleChange = ({
  accountData,
  setAccountData,
  field,
  value,
}) => {
  setAccountData({
    ...accountData,
    profile: {
      ...accountData.profile,
      [field]: value,
    },
  });
};

export const handleManageTwoFactor = async ({
  accountData,
  setAccountData,
  setMessage,
}) => {
  const updatedData = {
    ...accountData,
    security: {
      ...accountData.security,
      twoFactorEnabled: !accountData.security.twoFactorEnabled,
    },
  };

  setAccountData(updatedData);

  const response = await manageTwoFactorAuthentication(updatedData);

  if (response.success) {
    setMessage(response.message);
  }
};

export const handleSaveProfile = ({
  accountData,
  setPendingProfileData,
  setProfileOtp,
  setProfileOtpMessage,
  setProfileOtpOpen,
}) => {
  setPendingProfileData(accountData);
  setProfileOtp("");
  setProfileOtpMessage("");
  sendDummyOtp(() => {});
  setProfileOtpOpen(true);
};

export const handleVerifyProfileOtp = async ({
  profileOtp,
  pendingProfileData,
  setAccountData,
  setEditing,
  setProfileOtpOpen,
  setPendingProfileData,
  setProfileOtp,
  setProfileOtpMessage,
  setMessage,
}) => {
  if (!profileOtp) {
    setProfileOtpMessage("Please enter the OTP.");
    return;
  }

  if (profileOtp.length !== 6) {
    setProfileOtpMessage("Please enter a valid 6-digit OTP.");
    return;
  }

  if (profileOtp !== getDummyOtp()) {
    setProfileOtpMessage("Invalid OTP. Please try again.");
    return;
  }

  const response = await updateProfile(pendingProfileData);

  if (response.success) {
    setAccountData(pendingProfileData);
    await updatePersonalInformation(pendingProfileData);

    setEditing(false);
    setProfileOtpOpen(false);
    setPendingProfileData(null);
    setProfileOtp("");
    setProfileOtpMessage("");
    setMessage(response.message);
  }
};

export const handleChangePassword = ({
  changingPassword,
  newPassword,
  confirmNewPassword,
  setChangingPassword,
  setOtpSent,
  setMessage,
}) => {
  if (!changingPassword) {
    setChangingPassword(true);
    setOtpSent(false);
    setMessage("");
    return;
  }

  if (!newPassword || !confirmNewPassword) {
    setMessage("Please enter both password fields.");
    return;
  }

  if (newPassword !== confirmNewPassword) {
    setMessage("Passwords do not match.");
    return;
  }

  if (newPassword.length < 8) {
    setMessage("Password must be at least 8 characters.");
    return;
  }

  sendDummyOtp(() => {});
  setOtpSent(true);
  setMessage("OTP sent to your registered phone number.");
};

export const handleVerifyPasswordOtp = async ({
  otp,
  newPassword,
  accountData,
  setChangingPassword,
  setOtpSent,
  setNewPassword,
  setConfirmNewPassword,
  setOtp,
  setMessage,
}) => {
  if (!otp || otp.length !== 6) {
    setMessage("Please enter a valid 6-digit OTP.");
    return;
  }

  if (otp !== getDummyOtp()) {
    setMessage("Invalid OTP. Please try again.");
    return;
  }

  const updatedData = {
    ...accountData,
    security: {
      ...accountData.security,
      newPassword,
    },
  };

  const response = await changePassword(updatedData);

  if (response.success) {
    setChangingPassword(false);
    setOtpSent(false);
    setNewPassword("");
    setConfirmNewPassword("");
    setOtp("");
    setMessage(response.message);
  }
};

export const handleCloseProfileOtp = ({
  setProfileOtpOpen,
  setProfileOtp,
  setProfileOtpMessage,
  setPendingProfileData,
}) => {
  setProfileOtpOpen(false);
  setProfileOtp("");
  setProfileOtpMessage("");
  setPendingProfileData(null);
};