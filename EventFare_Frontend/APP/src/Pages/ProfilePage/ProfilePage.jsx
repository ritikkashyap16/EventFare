import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { clearAuthSession, getAuthSession } from "../../utils/authStorage.js";
import Navbar from "../../components/Navbar/Navbar.jsx";
import MyAccount from "./MyAccount.jsx";
import ProfilePage_Sidebar from "./ProfilePage_Sidebar.jsx";
import MyTickets from "./MyTickets.jsx";
import SettingsPage from './Settings.jsx'
import EFWallet from './EFWallet.jsx'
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
        return <CancelRefund embedded onConfirm={() => setActivePage("CancellationSuccess")} />;

      case "CancellationSuccess":
        return <CancellationSuccess embedded />;

      default:
        return <MyAccount />;
    }
  };

  return (
    <>
      <Navbar />

      <div className="h-screen w-full bg-black flex overflow-hidden">

        <ProfilePage_Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          session={session}
          onLogout={() => {
            clearAuthSession();
            navigate("/");
          }}
        />

        <main className="ml-[27vw] min-w-0 flex-1 h-[85vh] overflow-y-auto p-[1.5vw] text-white mt-[15vh]">
          {renderActiveComponent()}
        </main>

      </div>
    </>
  );
}