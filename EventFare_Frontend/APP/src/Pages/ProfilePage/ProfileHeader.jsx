import { Pencil } from "lucide-react";

export default function ProfileHeader({ onEdit }) {
  return (
    <div className="flex w-full items-center justify-between gap-4 rounded-[14px] bg-[#141418] px-[21px] py-[17px]">
      <div>
        <h1 className="text-[15px] font-semibold text-white">Profile Settings</h1>
        <p className="mt-1 text-xs text-[#bcbcbc]">
          Manage your personal information and account settings
        </p>
      </div>

      <button
        type="button"
        onClick={onEdit}
        className="flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#565669] bg-transparent px-4 text-[13px] font-medium text-white transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Pencil size={14} strokeWidth={2} aria-hidden="true" />
        Edit Profile
      </button>
    </div>
  );
}