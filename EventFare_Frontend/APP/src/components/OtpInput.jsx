import { useRef } from "react";

export default function OtpInput({ value, onChange, length = 4 }) {
  const inputRefs = useRef([]);
  const digits = String(value || "").slice(0, length).split("");

  const updateDigit = (input, index) => {
    const pastedDigits = input.replace(/\D/g, "");
    if (!pastedDigits) {
      const next = digits.slice();
      next[index] = "";
      onChange(next.join(""));
      return;
    }

    const next = digits.slice();
    pastedDigits.slice(0, length - index).split("").forEach((digit, offset) => {
      next[index + offset] = digit;
    });
    onChange(next.join(""));
    inputRefs.current[Math.min(index + pastedDigits.length, length - 1)]?.focus();
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pastedDigits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pastedDigits) return;
    onChange(pastedDigits);
    inputRefs.current[Math.min(pastedDigits.length, length - 1)]?.focus();
  };

  return (
    <div className="flex justify-center gap-3" onPaste={handlePaste}>
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(element) => { inputRefs.current[index] = element; }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={length}
          value={digits[index] || ""}
          onChange={(event) => updateDigit(event.target.value, index)}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && !digits[index] && index > 0) {
              inputRefs.current[index - 1]?.focus();
            }
            if (event.key === "ArrowLeft" && index > 0) inputRefs.current[index - 1]?.focus();
            if (event.key === "ArrowRight" && index < length - 1) inputRefs.current[index + 1]?.focus();
          }}
          className="w-13 h-14 bg-[#18181c] border border-zinc-700/60 rounded-lg text-white text-xl font-bold text-center outline-none focus:border-zinc-500 transition"
          aria-label={`OTP digit ${index + 1}`}
        />
      ))}
    </div>
  );
}