import { Pencil } from "lucide-react";

export default function ProfileHeader({ onEdit }) {
  return (
    <div className="w-full bg-zinc-950 rounded-[14px] px-[27px] py-[24px] flex items-center justify-between mb-10">
      <div>
        <h1 className="text-[21px] font-semibold">Profile Settings</h1>
        <p className="text-gray-300 text-[14px] mt-[3px]">
          Manage your personal information and account settings
        </p>
      </div>

      <button type="button" onClick={onEdit} className="flex items-center gap-[10px] text-white text-[14px] hover:text-gray-300 transition">
        <Pencil size={17} strokeWidth={2} />
        <span>Edit Profile</span>
      </button>
    </div>
  );
}