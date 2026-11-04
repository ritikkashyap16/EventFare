import { useNavigate } from "react-router-dom";
import { User, Ticket, Wallet, Gift, HelpCircle, Settings, LogOut } from "lucide-react";
import Profilee from "../../assets/cast2.png";
import { isWalletActivated } from "../../utils/authStorage.js";

export default function ProfilePage_Sidebar({ activePage, setActivePage, session, onLogout }) {
  const navigate = useNavigate();

  const menuItems = [
    { name: "MyAccount", label: "My Account", icon: User },
    { name: "MyTickets", label: "My Tickets", icon: Ticket },
    { name: "EFWallet", label: "EF Wallet", icon: Wallet },
    { name: "ReferAndEarn", label: "Refer and Earn", icon: Gift },
    { name: "HelpAndSupport", label: "Help & Support", icon: HelpCircle },
    { name: "Settings", label: "Settings", icon: Settings },
  ];

  const handleMenuClick = (name) => {
    if (name === "EFWallet" && !isWalletActivated(session)) {
      navigate("/wallet/activate");
      return;
    }
    setActivePage(name);
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-[24vw] min-w-[288px] max-w-[387px] overflow-y-auto bg-[#0101084D] border-r border-zinc-800 px-7 py-7">
      <div className="w-full flex flex-col items-start">
        <div className="w-full flex justify-center mt-10">
          <div className="flex items-center gap-4 ml-[2vw] mt-10">
            <div className="w-16 h-16 rounded-lg overflow-hidden border border-zinc-700 shrink-0">
              <img src={Profilee} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0 flex flex-col justify-center">
              <h2 className="text-white text-base font-semibold truncate">{session.name || session.fullName || "Account"}</h2>
              <p className="text-zinc-500 text-xs mt-1 truncate">{session.email || ""}</p>
            </div>
          </div>
        </div>

        <div className="w-[90%] flex flex-col items-center mt-8 ml-[3vw]">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.name;

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => handleMenuClick(item.name)}
                className={`w-full flex items-center justify-start gap-3 px-6 py-3 rounded-xl mt-3 transition ${isActive ? "text-[#FCFC65]" : "text-zinc-300 hover:text-[#FCFC65]"}`}
              >
                <Icon size={20} strokeWidth={2} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}

          <button type="button" onClick={onLogout} className="w-[60%] flex items-center justify-start gap-3 px-6 py-3 rounded-xl mt-9 text-red-500 bg-[#141418] hover:bg-zinc-900 ml-[-5vw]">
            <LogOut size={20} strokeWidth={2} />
            <span className="text-sm font-medium">Log Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
