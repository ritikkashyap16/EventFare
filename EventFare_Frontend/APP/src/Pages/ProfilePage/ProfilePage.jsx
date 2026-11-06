import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { clearAuthSession, getAuthSession } from "../../utils/authStorage.js";
import MyAccount from "./MyAccount.jsx";
import ProfilePage_Sidebar from "./ProfilePage_Sidebar.jsx";
import MyTickets from "./MyTickets.jsx";
import SettingsPage from "./Settings.jsx";
import EFWallet from "./EFWallet.jsx";
import EmbeddedPage from "./EmbeddedPage.jsx";
import CancelRefund from "../CancelRefund/CancelRefund.jsx";
import CancellationSuccess from "../CancellationSuccess/CancellationSuccess.jsx";
import ReferAndEarn from "./ReferAndEarn.jsx";
import HelpAndSupport from "./HelpAndSupport.jsx";

export default function ProfilePage() {
  const navigate = useNavigate();
  const session = getAuthSession();
  const [activePage, setActivePage] = useState("MyAccount");

  if (!session) return <Navigate to="/login" replace />;

  const renderActiveComponent = () => {
    switch (activePage) {
      case "MyAccount":
        return <MyAccount />;

      case "MyTickets":
        return <MyTickets setActivePage={setActivePage} />;

      case "EFWallet":
        return <EFWallet />;

      case "ReferAndEarn":
        return <ReferAndEarn />;

      case "HelpAndSupport":
        return <HelpAndSupport />;

      case "Settings":
        return <SettingsPage />;

      case "CancelRefund":
        return (
          <EmbeddedPage>
            <CancelRefund embedded onConfirm={() => setActivePage("CancellationSuccess")} />
          </EmbeddedPage>
        );

      case "CancellationSuccess":
        return (
          <EmbeddedPage>
            <CancellationSuccess embedded />
          </EmbeddedPage>
        );

      default:
        return <MyAccount />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gradient-to-b from-[#0c0c0f] to-[#010108] font-['Inter'] text-white">
      <ProfilePage_Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        session={session}
        onLogout={() => {
          clearAuthSession();
          navigate("/");
        }}
      />

      <main className="relative min-w-0 flex-1 overflow-y-auto pb-12 pl-[35px] pr-10 pt-12">
        <div className="mx-auto w-full max-w-[991px]">{renderActiveComponent()}</div>
      </main>
    </div>
  );
}