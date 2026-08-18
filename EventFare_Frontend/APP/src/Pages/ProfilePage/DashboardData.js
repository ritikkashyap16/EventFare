import { useState } from "react";

const initialDashboardData = {
  user: {
    name: "Chandrika",
  },
  rewards: {
    points: 550,
    target: 1000,
    label: "550 EFpoints to your next Free Ticket",
  },
  stats: {
    points: 550,
    moviesBooked: 14,
    walletBalance: 127.5,
  },
  upcoming: {
    count: 1,
    action: "View your bookings",
  },
  watchlist: {
    count: 2,
    action: "View saved titles",
  },
  wallet: {
    balance: 127.5,
    action: "Top up your wallet",
  },
};

export const useDashboardData = () => {
  const [dashboardData, setDashboardData] = useState(initialDashboardData);

  const updateDashboardData = (newData) => {
    setDashboardData((prev) => ({
      ...prev,
      ...newData,
    }));
  };

  const getDashboardData = async () => {
    // Later connect backend here
    return Promise.resolve(initialDashboardData);
  };

  return {
    dashboardData,
    setDashboardData,
    updateDashboardData,
    getDashboardData,
  };
};