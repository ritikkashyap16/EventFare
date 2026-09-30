import { useState } from "react";
import { initialMyAccountData } from "./ProfilePage_data.js";
import { getAuthSession } from "../../utils/authStorage.js";
import {
  handleEditProfile,
  handleChange,
  handleManageTwoFactor,
  handleSaveProfile,
  handleVerifyProfileOtp,
  handleChangePassword,
  handleVerifyPasswordOtp,
  handleCloseProfileOtp,
} from "./MyAccount_Handlers.js";

import ProfileHeader from "./ProfileHeader.jsx";
import PersonalInformation from "./PersonalInformation.jsx";
import SecuritySettings from "./MyAccountSecuritySettings.jsx";
import ProfileOtpPopup from "./ProfileOtpPopup.jsx";

export default function MyAccount() {
  const [accountData, setAccountData] = useState(() => {
    const session = getAuthSession();
    return {
      ...initialMyAccountData,
      profile: {
        ...initialMyAccountData.profile,
        fullName: session?.name || session?.fullName || initialMyAccountData.profile.fullName,
        email: session?.email || initialMyAccountData.profile.email,
        phoneNumber: session?.phone ? `+91 ${session.phone}` : initialMyAccountData.profile.phoneNumber,
      },
    };
  });
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [profileOtpOpen, setProfileOtpOpen] = useState(false);
  const [profileOtp, setProfileOtp] = useState("");
  const [pendingProfileData, setPendingProfileData] = useState(null);
  const [profileOtpMessage, setProfileOtpMessage] = useState("");

  return (
    <div className="w-full min-h-screen bg-black text-white space-y-[6.9]">
      <ProfileHeader
        onEdit={() =>
          handleEditProfile({
            accountData,
            setEditing,
            setMessage,
          })
        }
      />

      <PersonalInformation
        accountData={accountData}
        editing={editing}
        onChange={(field, value) =>
          handleChange({
            accountData,
            setAccountData,
            field,
            value,
          })
        }
        onSave={() =>
          handleSaveProfile({
            accountData,
            setPendingProfileData,
            setProfileOtp,
            setProfileOtpMessage,
            setProfileOtpOpen,
          })
        }
      />

      <SecuritySettings
        accountData={accountData}
        changingPassword={changingPassword}
        newPassword={newPassword}
        confirmNewPassword={confirmNewPassword}
        otpSent={otpSent}
        otp={otp}
        setNewPassword={setNewPassword}
        setConfirmNewPassword={setConfirmNewPassword}
        setOtp={setOtp}
        onManageTwoFactor={() =>
          handleManageTwoFactor({
            accountData,
            setAccountData,
            setMessage,
          })
        }
        onChangePassword={() =>
          handleChangePassword({
            changingPassword,
            newPassword,
            confirmNewPassword,
            setChangingPassword,
            setOtpSent,
            setMessage,
            setOtp,
          })
        }
        onVerifyOtp={() =>
          handleVerifyPasswordOtp({
            otp,
            newPassword,
            accountData,
            setChangingPassword,
            setOtpSent,
            setNewPassword,
            setConfirmNewPassword,
            setOtp,
            setMessage,
          })
        }
      />

      {message && (
        <p className="text-gray-300 text-[12px] mt-10">
          {message}
        </p>
      )}

      <ProfileOtpPopup
        open={profileOtpOpen}
        otp={profileOtp}
        message={profileOtpMessage}
        setOtp={setProfileOtp}
        onVerify={() =>
          handleVerifyProfileOtp({
            profileOtp,
            pendingProfileData,
            setAccountData,
            setEditing,
            setProfileOtpOpen,
            setPendingProfileData,
            setProfileOtp,
            setProfileOtpMessage,
            setMessage,
          })
        }
        onClose={() =>
          handleCloseProfileOtp({
            setProfileOtpOpen,
            setProfileOtp,
            setProfileOtpMessage,
            setPendingProfileData,
          })
        }
      />
    </div>
  );
}