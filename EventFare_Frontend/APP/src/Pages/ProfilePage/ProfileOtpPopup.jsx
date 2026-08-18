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
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70">
      <div className="w-[30vw] bg-zinc-950 border border-zinc-800 rounded-[14px] p-[27px] shadow-2xl">
        <h2 className="text-white text-[20px] font-semibold">
          Verify Profile Changes
        </h2>

        <p className="text-gray-300 text-[13px] mt-[8px]">
          Enter the 6-digit OTP sent to your registered phone number.
        </p>

        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          autoFocus
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
          placeholder="Enter 6-digit OTP"
          className="w-full h-[45px] mt-[20px] bg-zinc-900 border border-zinc-800 rounded-[9px] px-[15px] text-white text-[14px] outline-none focus:border-yellow-300 tracking-[4px]"
        />

        {message && (
          <p className="text-red-400 text-[12px] mt-[8px]">
            {message}
          </p>
        )}

        <div className="flex justify-end gap-[10px] mt-[20px]">
          <button type="button" onClick={onClose} className="px-[17px] py-[10px] rounded-[10px] border border-zinc-800 text-[14px] text-white hover:bg-zinc-800 transition">
            Cancel
          </button>

          <button type="button" onClick={onVerify} className="px-[17px] py-[10px] rounded-[10px] bg-yellow-300 text-black text-[14px] font-semibold hover:bg-yellow-200 transition">
            Verify & Save
          </button>
        </div>
      </div>
    </div>
  );
}