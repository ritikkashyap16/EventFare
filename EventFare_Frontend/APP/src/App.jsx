import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import SeatSelectionPage from "./Pages/SeatSelectionPage/SeatSelectionPage";
import EventPage from "./Pages/EventPage/EventPage";
import Food_DrinksPageCaller from "./Pages/FoodDrinksPage/FoodDrinksPage.jsx";
import TicketSuccessfulPage from "./Pages/TicketSuccessfulPage/TicketSuccessfulPage.jsx";
import AuthPage from "./Pages/AuthPage/AuthPage.jsx";
import ProfilePage from "./Pages/ProfilePage/ProfilePage.jsx";

const pages = [
  { path: "/", name: "Auth" },
  { path: "/event", name: "Event" },
  { path: "/seats", name: "Seats" },
  { path: "/food-drinks", name: "Food & Drinks" },
  { path: "/ticket-success", name: "Ticket Success" },
  { path: "/profile", name: "Profile" },
];

const PageNavigator = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentIndex = pages.findIndex((page) => page.path === location.pathname);
  const nextIndex = currentIndex === -1 || currentIndex === pages.length - 1 ? 0 : currentIndex + 1;
  const nextPage = pages[nextIndex];

  return (
    <button
      onClick={() => navigate(nextPage.path)}
      className="fixed top-[2vh] right-[2vw] z-[9999] flex items-center gap-[0.6vw] rounded-full border border-[#3a3a42] bg-[#17171c] px-[1.2vw] py-[0.9vh] text-[0.8rem] font-medium text-white shadow-lg transition-all duration-200 hover:border-[#f5f52f] hover:bg-[#202027] hover:text-[#f5f52f]"
    >
      <span>Next: {nextPage.name}</span>
      <span className="text-[1rem]">→</span>
    </button>
  );
};

function App() {
  return (
    <BrowserRouter>
      <PageNavigator />
      <Routes>
        <Route path="/event" element={<EventPage />} />
        <Route path="/seats" element={<SeatSelectionPage />} />
        <Route path="/food-drinks" element={<Food_DrinksPageCaller />} />
        <Route path="/ticket-success" element={<TicketSuccessfulPage />} />
        <Route path="/" element={<AuthPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;