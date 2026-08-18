import { BrowserRouter, Routes, Route } from "react-router-dom";
import SeatSelectionPage from "./Pages/SeatSelectionPage/SeatSelectionPage";
import EventPage from "./Pages/EventPage/EventPage";
import Food_DrinksPageCaller from "./Pages/FoodDrinksPage/FoodDrinksPage.jsx";
import TicketSuccessfulPage from "./Pages/TicketSuccessfulPage/TicketSuccessfulPage.jsx";
import AuthPage from "./Pages/AuthPage/AuthPage.jsx";
import ProfilePage from "./Pages/ProfilePage/ProfilePage.jsx";
function App() {
  return (
    <BrowserRouter>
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
