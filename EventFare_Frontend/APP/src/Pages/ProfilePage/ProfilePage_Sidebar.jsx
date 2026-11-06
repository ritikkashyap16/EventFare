import { Link } from "react-router-dom";
import { CircleHelp, CircleUser, HandCoins, LogOut, Settings, Ticket, Wallet } from "lucide-react";
import logo from "../../assets/logo.svg";
import Profilee from "../../assets/cast2.png";

const MENU_ITEMS = [
  { name: "MyAccount", label: "My Account", icon: CircleUser },
  { name: "MyTickets", label: "My Tickets", icon: Ticket },
  { name: "EFWallet", label: "EF Wallet", icon: Wallet },
  { name: "ReferAndEarn", label: "Refer and Earn", icon: HandCoins },
  { name: "HelpAndSupport", label: "Help & Support", icon: CircleHelp },
  { name: "Settings", label: "Settings", icon: Settings },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function ProfilePage_Sidebar({ activePage, setActivePage, session, onLogout }) {
  return (
    <aside className="flex h-screen w-[27vw] min-w-[300px] max-w-[390px] shrink-0 flex-col overflow-y-auto bg-[#010108] px-[43px] pb-10 pt-[30px]">
      <Link to="/home" aria-label="Go to home" className={`block w-fit ${focusRing}`}>
        <img src={logo} alt="Events Fare" className="h-[46px] w-auto" />
      </Link>

      <div className="mt-[89px] flex items-center gap-4">
        <img
          src={Profilee}
          alt="Profile"
          className="h-[100px] w-[100px] shrink-0 rounded-md object-cover"
        />
        <div className="min-w-0">
          <h2 className="truncate text-base font-medium text-white">
            {session.name || session.fullName || "Account"}
          </h2>
          <p className="mt-1 truncate text-sm text-[#bcbcbc]">{session.email || ""}</p>
        </div>
      </div>

      <nav aria-label="Profile menu" className="mt-[54px] flex flex-col gap-6">
        {MENU_ITEMS.map(({ name, label, icon: Icon }) => {
          const isActive = activePage === name;

          return (
            <button
              key={name}
              type="button"
              onClick={() => setActivePage(name)}
              aria-current={isActive ? "page" : undefined}
              className={`flex h-12 cursor-pointer items-center gap-2 border-0 bg-transparent px-1 text-left text-[19px] leading-none transition-colors ${focusRing} ${
                isActive ? "text-[#fcfc65]" : "text-[#f1f1f3] hover:text-[#fcfc65]"
              }`}
            >
              <Icon size={22} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={onLogout}
        className={`mt-10 flex h-[50px] w-[184px] cursor-pointer items-center gap-3 rounded-[10px] border border-[#25252c] bg-[#141418] px-[19px] text-[19px] text-[#ef4444] transition-colors hover:bg-[#1b1b1f] ${focusRing}`}
      >
        <LogOut size={20} strokeWidth={1.8} aria-hidden="true" />
        Log Out
      </button>
    </aside>
  );
}