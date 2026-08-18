import { Trophy, Film, WalletCards } from "lucide-react";
import { useDashboardData } from "./DashboardData";
import DashboardRow from "./DashboardRow";

const DashboardPage = () => {
  const { dashboardData } = useDashboardData();
  const { user, rewards, stats, upcoming, watchlist, wallet } = dashboardData;
  const rewardProgress = (rewards.points / rewards.target) * 100;

  return (
    <main className="w-full  bg-transparent px-[5.04vw] py-[2vh] text-white h-fit">
      <div className="w-full max-w-[800px]">
        <div>
          <h1 className="text-[1rem] font-semibold">Welcome Back, {user.name}!</h1>
          <p className="mt-[0.24vh] text-[0.76rem] text-[#b0b0b8]">Here's your cinema activity overview</p>
        </div>
        <div className="mt-[4.16vh]">
          <div className="flex items-center gap-[0.48vw] text-[0.76rem]">
            <span>{rewards.label}</span>
            <Trophy size={14} strokeWidth={2} />
          </div>
          <div className="mt-[1.44vh] w-[56%] h-[0.52rem] rounded-full bg-[#444451] overflow-hidden">
            <div className="h-full rounded-full bg-[#FFFFC4]" style={{ width: `${rewardProgress}%` }} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-[1.04vw] mt-[6vh]">
          <div className="h-[17.6vh] rounded-[0.44rem] border border-[#29292f] bg-[#151519] flex flex-col items-center justify-center">
            <h2 className="text-[1.92rem] font-semibold">{stats.points}</h2>
            <p className="mt-[1.2vh] text-[0.72rem] text-[#b2b2ba]">points to your next reward</p>
            <div className="mt-[2vh] w-[54%] h-[0.44rem] rounded-full bg-[#444451] overflow-hidden">
              <div className="h-full w-[40%] rounded-full bg-[#f5f52f]" />
            </div>
          </div>
          <div className="h-[17.6vh] rounded-[0.44rem] border border-[#29292f] bg-[#151519] flex flex-col items-center justify-center">
            <h2 className="text-[1.92rem] font-semibold">{stats.moviesBooked}</h2>
            <p className="mt-[1.2vh] text-[0.72rem] text-[#b2b2ba]">Movies You've Booked</p>
          </div>
          <div className="h-[17.6vh] rounded-[0.44rem] border border-[#29292f] bg-[#151519] flex flex-col items-center justify-center">
            <h2 className="text-[1.72rem] font-semibold">₹{stats.walletBalance.toFixed(2)}</h2>
            <p className="mt-[1.2vh] text-[0.72rem] text-[#b2b2ba]">Your wallet balance</p>
          </div>
        </div>
        <DashboardRow icon={<Film size={18} strokeWidth={2} />} title="Coming Up For You" description={`You have ${upcoming.count} upcoming movie`} action={upcoming.action} />
        <DashboardRow icon={<Film size={18} strokeWidth={2} />} title="Waiting In Your Watchlist" description={`You have ${watchlist.count} movies saved to watch later`} action={watchlist.action} />
        <DashboardRow icon={<WalletCards size={18} strokeWidth={2} />} title="Your Wallet Balance" description={`₹${wallet.balance.toFixed(2)} ready to use for your next movie`} action={wallet.action} />
      </div>
    </main>
  );
};

export default DashboardPage;