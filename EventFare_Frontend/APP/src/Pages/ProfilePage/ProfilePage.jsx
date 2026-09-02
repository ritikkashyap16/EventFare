import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar.jsx";
import MyAccount from "./MyAccount.jsx";
import ProfilePage_Sidebar from "./ProfilePage_Sidebar.jsx";
import MyTickets from "./MyTickets.jsx";
import SettingsPage from './Settings.jsx'
import EFWallet from './EFWallet.jsx'
import CancelRefund from "../CancelRefund/CancelRefund.jsx";
import CancellationSuccess from "../CancellationSuccess/CancellationSuccess.jsx";


function ReferAndEarn() {
  return <div>Refer and Earn</div>;
}

function HelpAndSupport() {
  return <div>Help & Support</div>;
}



export default function ProfilePage() {
  const [activePage, setActivePage] = useState("MyAccount");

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
        />

        <main className="ml-[27vw] min-w-0 flex-1 h-[85vh] overflow-y-auto p-[1.5vw] text-white mt-[15vh]">
          {renderActiveComponent()}
        </main>

      </div>
    </>
  );
}