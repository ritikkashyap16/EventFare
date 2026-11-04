import { useState, useEffect } from "react";
import { Navigate, useNavigate, useLocation } from "react-router-dom";
import { clearAuthSession, getAuthSession, isWalletActivated } from "../../utils/authStorage.js";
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
import LogoutModal from "./LogoutModal.jsx";

export default function ProfilePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const session = getAuthSession();
  const [activePage, setActivePage] = useState(location.state?.activePage || "MyAccount");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    if (location.state?.activePage) {
      setActivePage(location.state.activePage);
    }
    if (location.state?.openLogout) {
      setShowLogoutModal(true);
    }
  }, [location.state]);

  if (!session) return <Navigate to="/login" replace />;

  const renderActiveComponent = () => {
    switch (activePage) {
      case "MyAccount":
        return <MyAccount />;

      case "MyTickets":
        return <MyTickets setActivePage={setActivePage} />;

      case "EFWallet":
        if (!isWalletActivated(session)) {
          return <Navigate to="/wallet/activate" replace />;
        }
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
          onLogout={() => setShowLogoutModal(true)}
        />

        <main className="ml-[27vw] min-w-0 flex-1 h-[85vh] overflow-y-auto p-[1.5vw] text-white mt-[15vh]">
          {renderActiveComponent()}
        </main>

      </div>

      {/* Logout Confirmation Modal (Matching uploaded design) */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={() => {
          clearAuthSession();
          setShowLogoutModal(false);
          navigate("/");
        }}
      />
    </>
  );
}
