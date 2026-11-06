import { Bell, CheckCheck, Ticket, Clapperboard, Megaphone, IndianRupee, BadgePercent, ChevronRight } from "lucide-react";

const ICONS = {
  ticket: Ticket,
  clapper: Clapperboard,
  megaphone: Megaphone,
  rupee: IndianRupee,
  offer: BadgePercent,
};

export const initialNotifications = [
  { id: 1, group: "Today", icon: "ticket", title: "Your tickets for F1 The Movie are confirmed", meta: "2 min ago · View your e-tickets", read: false, href: "/profile" },
  { id: 2, group: "Today", icon: "clapper", title: "Avengers: Doomsday now open for booking", meta: "1 hr ago · Book your seats now", read: false, href: "/home" },
  { id: 3, group: "Yesterday", icon: "megaphone", title: "Refer and Earn upto ₹20 credits", meta: "Yesterday · Invite friends & earn", read: true, href: "/profile" },
  { id: 4, group: "Yesterday", icon: "rupee", title: "Your EF Wallet has unused balance of ₹50", meta: "Yesterday · Use it on your next booking", read: true, href: "/profile" },
  { id: 5, group: "Earlier this week", icon: "offer", title: "10% off upto ₹70 on all UPI payments", meta: "Yesterday · Save more", read: true, href: "/home" },
  { id: 6, group: "Earlier this week", icon: "rupee", title: "Your EF Wallet has unused balance of ₹50", meta: "Yesterday · Use it on your next booking", read: true, href: "/profile" },
];

export default function NotificationPanel({ notifications, onMarkAllRead, onItemClick }) {
  const unread = notifications.filter((n) => !n.read).length;
  const groups = [...new Set(notifications.map((n) => n.group))];

  return (
    <div className="absolute right-0 top-full mt-3 w-[340px] max-w-[92vw] overflow-hidden rounded-[10px] bg-[#121218] text-white shadow-2xl">
     
      <div className="flex items-center justify-between border-b-2 border-[#4b4560] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="relative">
            <Bell size={20} />
            {unread > 0 && <span className="absolute -right-0.5 -top-0.5 h-[7px] w-[7px] rounded-full bg-[#E5322D]" />}
          </span>
          <span className="text-[15px]">Notifications</span>
          {unread > 0 && (
            <span className="rounded-full bg-[#E5322D] px-2 py-[2px] text-[11px] font-bold">{unread} new</span>
          )}
        </div>

        <button
          type="button"
          onClick={onMarkAllRead}
          className="flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-[12px] font-bold text-[#FFFF00]"
        >
          <CheckCheck size={16} />
          Mark all as read
        </button>
      </div>

      <div className="max-h-[70vh] overflow-y-auto px-3 pb-3 [scrollbar-width:thin] [scrollbar-color:#3b3b46_transparent]">
        {groups.map((group) => (
          <div key={group}>
            <div className="px-2 pb-2 pt-4 text-[12px] font-bold uppercase tracking-wide text-[#b5b5c0]">{group}</div>

            <div className="flex flex-col gap-2">
              {notifications
                .filter((n) => n.group === group)
                .map((n) => {
                  const Icon = ICONS[n.icon] || Bell;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => onItemClick(n)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-[12px] border bg-transparent px-3 py-2.5 text-left text-white ${
                        n.read ? "border-transparent" : "border-[#3b3b46] bg-[#17171f]"
                      }`}
                    >
                      <span
                        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border ${
                          n.read ? "border-[#3b3b46] text-[#d9a21b]" : "border-[#FFFF00] text-[#FFFF00]"
                        }`}
                      >
                        <Icon size={20} strokeWidth={1.8} />
                        {!n.read && <span className="absolute -right-1 -top-1 h-[9px] w-[9px] rounded-full bg-[#E5322D]" />}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className={`block text-[13px] leading-tight ${n.read ? "font-semibold text-[#b5b5c0]" : "font-bold"}`}>
                          {n.title}
                        </span>
                        <span className="mt-1 block text-[11px] text-[#8c8c9a]">{n.meta}</span>
                      </span>

                      <ChevronRight size={16} className="shrink-0 text-[#b5b5c0]" />
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}