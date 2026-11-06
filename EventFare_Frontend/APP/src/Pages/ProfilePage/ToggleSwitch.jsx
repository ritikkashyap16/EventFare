export default function ToggleSwitch({ enabled, onClick, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      onClick={onClick}
      className={`relative h-[30px] w-[50px] shrink-0 cursor-pointer rounded-full border-0 p-0 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        enabled ? "bg-[#fcfc65]" : "bg-[#44445a]"
      }`}
    >
      <span
        className={`absolute top-1 h-[22px] w-[22px] rounded-full transition-all duration-200 ${
          enabled ? "left-6 bg-[#141418]" : "left-1 bg-white"
        }`}
      />
    </button>
  );
}