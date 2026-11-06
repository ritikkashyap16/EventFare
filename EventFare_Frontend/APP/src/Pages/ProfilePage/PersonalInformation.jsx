import { useId } from "react";
import { User, Mail, Phone, MapPin } from "lucide-react";

export default function PersonalInformation({ accountData, editing, onChange, onSave }) {
  const { profile } = accountData;

  return (
    <div className="w-full rounded-[14px] bg-[#141418] px-[21px] pb-[21px] pt-[22px]">
      <h2 className="text-sm font-semibold text-white">Personal Information</h2>

      <div className="mt-[26px] grid grid-cols-1 gap-x-[17px] gap-y-[22px] sm:grid-cols-2">
        <Field label="Full Name" icon={User} value={profile.fullName} editing={editing} onChange={(v) => onChange("fullName", v)} />
        <Field label="Email Address" icon={Mail} type="email" value={profile.email} editing={editing} onChange={(v) => onChange("email", v)} />
        <Field label="Username" value={profile.username} editing={editing} onChange={(v) => onChange("username", v)} />
        <Field label="Phone Number" icon={Phone} type="tel" value={profile.phoneNumber} editing={editing} onChange={(v) => onChange("phoneNumber", v)} />
        <Field label="Address" icon={MapPin} value={profile.address} editing={editing} onChange={(v) => onChange("address", v)} full />
      </div>

      {editing && (
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onSave}
            className="cursor-pointer rounded-lg border-0 bg-[#fcfc65] px-5 py-2.5 text-[13px] font-bold text-black transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
}

function Field({ label, icon: Icon, type = "text", value, editing, onChange, full }) {
  const id = useId();

  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold text-white">
        {label}
      </label>

      <div className="flex h-[34px] items-center gap-[13px] rounded-md bg-[#1b1b1f] px-[13px] focus-within:ring-1 focus-within:ring-[#fcfc65]/60">
        {Icon && <Icon size={14} strokeWidth={2} className="shrink-0 text-[#fcfc65]" aria-hidden="true" />}

        {editing ? (
          <input
            id={id}
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full min-w-0 border-0 bg-transparent text-[13px] text-white outline-none"
          />
        ) : (
          <span id={id} className="truncate text-[13px] text-white">
            {value}
          </span>
        )}
      </div>
    </div>
  );
}