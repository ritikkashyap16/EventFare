import { Shield, Lock } from "lucide-react";
import OtpInput from "../../components/OtpInput.jsx";

const outlineBtn =
  "h-[31px] shrink-0 cursor-pointer rounded-md border border-[#565669] bg-transparent px-[13px] text-xs font-medium text-white transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const passwordInput =
  "h-10 w-full rounded-md border border-[#25252c] bg-[#141418] px-4 text-[13px] text-white placeholder:text-[#a6a6b9] outline-none focus:border-[#fcfc65]/70";

const yellowBtn =
  "h-10 w-full cursor-pointer rounded-md border-0 bg-[#fcfc65] text-[13px] font-bold text-black transition hover:brightness-95";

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
  const { security, profile } = accountData;

  return (
    <div className="w-full rounded-[14px] bg-[#141418] px-[21px] pb-[21px] pt-[22px]">
      <h2 className="text-sm font-semibold text-white">Security Settings</h2>

      <div className="mt-[22px] space-y-[17px]">
      
        <div className="flex w-full items-center justify-between gap-4 rounded-lg bg-[#19191d] px-4 py-[13px]">
          <div className="flex items-center gap-3">
            <Shield size={16} strokeWidth={2} className="shrink-0 text-[#fcfc65]" aria-hidden="true" />
            <div>
              <h3 className="text-[13px] font-semibold text-white">Two-Factor Authentication</h3>
              <p className="mt-0.5 text-[11px] text-[#bcbcbc]">
                {security.twoFactorEnabled ? `Enabled via ${security.twoFactorMethod}` : "Disabled"}
              </p>
            </div>
          </div>

          <button type="button" onClick={onManageTwoFactor} className={outlineBtn}>
            Manage
          </button>
        </div>

        <div className="w-full rounded-lg bg-[#19191d] px-4 py-[13px]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Lock size={16} strokeWidth={2} className="shrink-0 text-[#fcfc65]" aria-hidden="true" />
              <div>
                <h3 className="text-[13px] font-semibold text-white">Password</h3>

                {!changingPassword && (
                  <p className="mt-0.5 text-[11px] text-[#bcbcbc]">
                    Last changed {security.passwordLastChanged}
                  </p>
                )}
              </div>
            </div>

            {!changingPassword && (
              <button type="button" onClick={onChangePassword} className={outlineBtn}>
                Change
              </button>
            )}
          </div>

          {changingPassword && (
            <div className="mt-5 space-y-3">
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                autoComplete="new-password"
                className={passwordInput}
              />

              <input
                type="password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                placeholder="Confirm new password"
                autoComplete="new-password"
                className={passwordInput}
              />

              {!otpSent ? (
                <button type="button" onClick={onChangePassword} className={yellowBtn}>
                  Send OTP
                </button>
              ) : (
                <>
                  <p className="text-xs text-[#bcbcbc]">OTP sent to {profile.phoneNumber}</p>

                  <OtpInput value={otp} onChange={setOtp} />

                  <button type="button" onClick={onVerifyOtp} className={yellowBtn}>
                    Verify OTP &amp; Change Password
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