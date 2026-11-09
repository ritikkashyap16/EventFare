import { useState, useEffect } from "react";
import { Navigate, useNavigate, useLocation } from "react-router-dom";
import { clearAuthSession, getAuthSession, isWalletActivated } from "../../utils/authStorage.js";
import MyAccount from "./MyAccount.jsx";
import ProfilePage_Sidebar from "./ProfilePage_Sidebar.jsx";
import MyTickets from "./MyTickets.jsx";
import SettingsPage from "./Settings.jsx";
import EFWallet from "./EFWallet.jsx";
import CancelRefund from "../CancelRefund/CancelRefund.jsx";
import CancellationSuccess from "../CancellationSuccess/CancellationSuccess.jsx";
import ReferAndEarn from "./ReferAndEarn.jsx";
import HelpAndSupport from "./HelpAndSupport.jsx";
import LogoutModal from "./LogoutModal.jsx";

export default function ProfilePage({ defaultPage }) {
  const navigate = useNavigate();
  const location = useLocation();
  const session = getAuthSession();
  const [activePage, setActivePage] = useState(defaultPage || location.state?.activePage || "MyAccount");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    if (defaultPage) {
      setActivePage(defaultPage);
    } else if (location.state?.activePage) {
      setActivePage(location.state.activePage);
    }
    if (location.state?.openLogout) {
      setShowLogoutModal(true);
    }
  }, [defaultPage, location.state]);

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
        return <CancelRefund />;

      case "CancellationSuccess":
        return <CancellationSuccess />;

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
        onLogout={() => setShowLogoutModal(true)}
      />

      <main className="relative min-w-0 flex-1 overflow-y-auto pb-12 pl-[35px] pr-10 pt-10">
        <div className="mx-auto w-full max-w-[991px]">{renderActiveComponent()}</div>
      </main>

      {/* Logout Confirmation Modal (Matching uploaded design) */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={() => {
          clearAuthSession();
          setShowLogoutModal(false);
          navigate("/login");
        }}
      />
    </div>
  );
}
