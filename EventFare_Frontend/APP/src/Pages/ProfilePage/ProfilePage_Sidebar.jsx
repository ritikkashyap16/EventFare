import { Link, useNavigate } from "react-router-dom";
import { CircleHelp, CircleUser, HandCoins, LogOut, Settings, Ticket, Wallet } from "lucide-react";
import logo from "../../assets/logo.svg";
import Profilee from "../../assets/cast2.png";
import { isWalletActivated } from "../../utils/authStorage.js";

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
  const navigate = useNavigate();

  const handleMenuClick = (name) => {
    if (name === "EFWallet" && !isWalletActivated(session)) {
      navigate("/wallet/activate");
      return;
    }
    setActivePage(name);
  };

  return (
    <aside className="flex h-screen w-[27vw] min-w-[300px] max-w-[390px] shrink-0 flex-col overflow-y-auto bg-[#010108] px-[43px] pb-10 pt-[30px] border-r border-[#1a1a24]">
      <Link to="/home" aria-label="Go to home" className={`block w-fit ${focusRing}`}>
        <img src={logo} alt="Events Fare" className="h-[46px] w-auto" />
      </Link>

      <div className="mt-[60px] flex items-center gap-4">
        <img
          src={Profilee}
          alt="Profile"
          className="h-[80px] w-[80px] shrink-0 rounded-md object-cover border border-[#2b2b36]"
        />
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-white">
            {session?.name || session?.fullName || "Account"}
          </h2>
          <p className="mt-1 truncate text-xs text-[#bcbcbc]">{session?.email || ""}</p>
        </div>
      </div>

      <nav aria-label="Profile menu" className="mt-10 flex flex-col gap-4">
        {MENU_ITEMS.map(({ name, label, icon: Icon }) => {
          const isActive = activePage === name;

          return (
            <button
              key={name}
              type="button"
              onClick={() => handleMenuClick(name)}
              aria-current={isActive ? "page" : undefined}
              className={`flex h-11 cursor-pointer items-center gap-3 border-0 bg-transparent px-2 text-left text-[16px] leading-none transition-colors ${focusRing} ${
                isActive ? "text-[#fcfc65] font-semibold" : "text-[#d8d8dd] hover:text-[#fcfc65]"
              }`}
            >
              <Icon size={20} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={onLogout}
        className={`mt-10 flex h-[46px] w-[170px] cursor-pointer items-center gap-3 rounded-[10px] border border-[#25252c] bg-[#141418] px-[19px] text-[16px] font-medium text-[#ef4444] transition-colors hover:bg-[#1b1b1f] ${focusRing}`}
      >
        <LogOut size={18} strokeWidth={1.8} aria-hidden="true" />
        Log Out
      </button>
    </aside>
  );
}
