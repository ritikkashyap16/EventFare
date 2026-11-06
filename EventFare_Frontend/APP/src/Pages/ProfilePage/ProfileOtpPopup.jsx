import OtpInput from "../../components/OtpInput.jsx";

export default function ProfileOtpPopup({
  open,
  otp,
  message,
  setOtp,
  onVerify,
  onClose,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 px-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-otp-title"
        className="w-[92vw] max-w-[432px] rounded-[14px] border border-[#25252c] bg-[#141418] p-[27px] shadow-2xl"
      >
        <h2 id="profile-otp-title" className="text-xl font-semibold text-white">
          Verify Profile Changes
        </h2>

        <p className="mt-2 text-[13px] text-[#bcbcbc]">
          Enter the 4-digit OTP sent to your registered phone number.
        </p>

        <div className="mt-5">
          <OtpInput value={otp} onChange={setOtp} />
        </div>

        {message && (
          <p role="alert" className="mt-2 text-xs text-red-400">
            {message}
          </p>
        )}

        <div className="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="h-10 cursor-pointer rounded-lg border border-[#565669] bg-transparent px-[17px] text-sm text-white transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onVerify}
            className="h-10 cursor-pointer rounded-lg border-0 bg-[#fcfc65] px-[17px] text-sm font-semibold text-black transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Verify &amp; Save
          </button>
        </div>
      </div>
    </div>
  );
}