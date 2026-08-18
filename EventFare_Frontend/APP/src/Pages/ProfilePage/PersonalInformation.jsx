import { User, Mail, Phone, MapPin } from "lucide-react";

export default function PersonalInformation({
  accountData,
  editing,
  onChange,
  onSave,
}) {
  return (
    <div className="w-full bg-zinc-950 rounded-[14px] px-[27px] py-[27px] mb-10">
      <h2 className="text-[17px] font-semibold mb-[27px]">
        Personal Information
      </h2>

      <div className="grid grid-cols-2 gap-x-[21px] gap-y-[24px]">
        <Field label="Full Name" icon={User} value={accountData.profile.fullName} editing={editing} onChange={(v) => onChange("fullName", v)} />
        <Field label="Email Address" icon={Mail} type="email" value={accountData.profile.email} editing={editing} onChange={(v) => onChange("email", v)} />
        <Field label="Username" value={accountData.profile.username} editing={editing} onChange={(v) => onChange("username", v)} />
        <Field label="Phone Number" icon={Phone} type="tel" value={accountData.profile.phoneNumber} editing={editing} onChange={(v) => onChange("phoneNumber", v)} />
        <Field label="Address" icon={MapPin} value={accountData.profile.address} editing={editing} onChange={(v) => onChange("address", v)} full />
      </div>

      {editing && (
        <div className="flex justify-end mt-[24px]">
          <button type="button" onClick={onSave} className="px-[21px] py-[10px] rounded-[10px] bg-yellow-300 text-black text-[14px] font-semibold hover:bg-yellow-200 transition">
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
}

function Field({ label, icon: Icon, type = "text", value, editing, onChange, full }) {
  return (
    <div className={full ? "col-span-2" : ""}>
      <label className="block text-[15px] font-medium mb-[10px]">
        {label}
      </label>

      <div className="w-full h-[48px] bg-zinc-900 rounded-[10px] px-[17px] flex items-center gap-[14px]">
        {Icon && <Icon size={17} strokeWidth={2} className="text-yellow-300 shrink-0" />}

        {editing ? (
          <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-transparent outline-none text-white text-[15px]" />
        ) : (
          <span className="text-[15px]">{value}</span>
        )}
      </div>
    </div>
  );
}