import { Trophy } from "lucide-react";
import logo from "../../assets/logo.svg";
import { useDashboardData } from "./DashboardData";

// Used until your data provides its own `coins` values
const DEFAULT_COINS = { balance: 1000, redeemed: 1000, earned: 2000 };

const formatCount = (n) => Number(n ?? 0).toLocaleString("en-IN");

const StatCard = ({ value, label }) => (
  <div className="flex h-[100px] items-center rounded-[4px] border border-[#25252c] bg-[#141418] pr-[22px]">
    <div className="flex-1 text-center">
      <p className="m-0 text-[30px] font-bold leading-[40px] text-white">{value}</p>
      <p className="mt-2 text-lg font-medium text-[#bcbcc6]">{label}</p>
    </div>

    <button
      type="button"
      className="h-10 w-[113px] shrink-0 cursor-pointer rounded-[4px] border border-[#565669] bg-transparent text-xs font-semibold text-white transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      View History
    </button>
  </div>
);

const EFWallet = () => {
  const { dashboardData } = useDashboardData();

  const rewards = dashboardData?.rewards ?? { points: 0, target: 1000 };
  const wallet = dashboardData?.wallet ?? { balance: 0 };
  const coins = { ...DEFAULT_COINS, ...dashboardData?.coins };

  const progress = rewards.target
    ? Math.min(100, Math.round((rewards.points / rewards.target) * 100))
    : 0;

  return (
    <div className="mx-auto w-full max-w-[915px] text-white">

      <h1 className="m-0 max-w-[430px] text-2xl font-medium leading-[34px] text-[#e8e8ec]">
        <span className="text-[32px] font-bold text-white">
          ₹{Number(wallet.balance ?? 0).toFixed(2)}
        </span>{" "}
        ready to use for your next movie
      </h1>

      <p className="mt-8 flex items-center gap-2 text-base">
        {rewards.points} EF points to your next Free Ticket
        <Trophy size={18} strokeWidth={1.8} aria-hidden="true" />
      </p>

      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-4 h-2 w-full max-w-[637px] overflow-hidden rounded-full bg-[#44445a]"
      >
        <div className="h-full rounded-full bg-[#fcfc65]" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-[50px] grid gap-12 lg:grid-cols-[417px_1fr]">
        <div>
          <section
            aria-label="EF Wallet balance"
            className="relative flex h-[210px] flex-col justify-between rounded-[14px] border-[3px] border-[#c9971f] bg-[#121216] p-6 shadow-[10px_10px_0_#7a0f18]"
          >
            <div className="flex items-start justify-between">
      
              <span className="block h-15 w-15 overflow-hidden" aria-hidden="true">
                <img src={logo} alt="" className="h-20 w-auto max-w-none" />
              </span>
              <h2 className="m-0 mr-3 mt-3 text-[30px] font-bold leading-none text-white">
                EF Wallet
              </h2>
            </div>

            <div className="flex items-center justify-center gap-[20px]">
              <span
                aria-hidden="true"
                className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-gradient-to-b from-[#efc868] to-[#c8962e] text-2xl font-bold text-[#3b2a05]"
              >
                EF
              </span>
              <p className="m-0 text-[38px] font-bold leading-none text-white">
                {formatCount(coins.balance)}
              </p>
            </div>
          </section>

          <button
            type="button"
            className="mt-8 cursor-pointer border-0 bg-transparent p-0 text-lg italic text-[#bcbcc6] underline transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Top Up Wallet
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <StatCard value={formatCount(coins.redeemed)} label="Coins Redeemed" />
          <StatCard value={formatCount(coins.earned)} label="Coins Earned" />
        </div>
      </div>
    </div>
  );
};

export default EFWallet;