import { Shield, Lock } from "lucide-react";

export default function SecuritySettings({
  accountData,
  changingPassword,
  newPassword,
  confirmNewPassword,
  otpSent,
  otp,
  setNewPassword,
  setConfirmNewPassword,
  setOtp,
  onManageTwoFactor,
  onChangePassword,
  onVerifyOtp,
}) {
  return (
    <div className="w-full bg-zinc-950 rounded-[14px] px-[27px] py-[27px]">
      <h2 className="text-[17px] font-semibold mb-[27px]">
        Security Settings
      </h2>

      <div className="space-y-[21px]">
        <div className="w-full bg-zinc-900 rounded-[10px] px-[21px] py-[17px] flex items-center justify-between">
          <div className="flex items-center gap-[17px]">
            <Shield size={21} strokeWidth={2} className="text-yellow-300" />
            <div>
              <h3 className="text-[15px] font-medium">
                Two-Factor Authentication
              </h3>
              <p className="text-gray-300 text-[14px] mt-[3px]">
                {accountData.security.twoFactorEnabled
                  ? `Enabled via ${accountData.security.twoFactorMethod}`
                  : "Disabled"}
              </p>
            </div>
          </div>

          <button type="button" onClick={onManageTwoFactor} className="px-[17px] py-[10px] rounded-[10px] border border-zinc-800 text-[14px] text-white hover:bg-zinc-800 transition">
            Manage
          </button>
        </div>

        <div className="w-full bg-zinc-900 rounded-[10px] px-[21px] py-[17px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-[17px]">
              <Lock size={21} strokeWidth={2} className="text-yellow-300" />
              <div>
                <h3 className="text-[15px] font-medium">Password</h3>

                {!changingPassword && (
                  <p className="text-gray-300 text-[14px] mt-[3px]">
                    Last changed {accountData.security.passwordLastChanged}
                  </p>
                )}
              </div>
            </div>

            {!changingPassword && (
              <button type="button" onClick={onChangePassword} className="px-[17px] py-[10px] rounded-[10px] border border-zinc-800 text-[14px] text-white hover:bg-zinc-800 transition">
                Change
              </button>
            )}
          </div>

          {changingPassword && (
            <div className="mt-[20px] space-y-[12px]">
              <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" className="w-full h-[45px] bg-zinc-950 border border-zinc-800 rounded-[9px] px-[15px] text-white text-[14px] outline-none" />

              <input type="password" value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} placeholder="Confirm new password" className="w-full h-[45px] bg-zinc-950 border border-zinc-800 rounded-[9px] px-[15px] text-white text-[14px] outline-none" />

              {!otpSent ? (
                <button type="button" onClick={onChangePassword} className="w-full h-[45px] rounded-[9px] bg-yellow-300 text-black text-[14px] font-semibold">
                  Send OTP
                </button>
              ) : (
                <>
                  <div className="text-gray-300 text-[13px]">
                    OTP sent to {accountData.profile.phoneNumber}
                  </div>

                  <input type="text" inputMode="numeric" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} placeholder="Enter 6-digit OTP" className="w-full h-[45px] bg-zinc-950 border border-zinc-800 rounded-[9px] px-[15px] text-white text-[14px] outline-none tracking-[4px]" />

                  <button type="button" onClick={onVerifyOtp} className="w-full h-[45px] rounded-[9px] bg-yellow-300 text-black text-[14px] font-semibold">
                    Verify OTP & Change Password
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}