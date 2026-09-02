import { BrowserRouter, Routes, Route } from "react-router-dom";
import SeatSelectionPage from "./Pages/SeatSelectionPage/SeatSelectionPage";
import EventPage from "./Pages/EventPage/EventPage";
import Food_DrinksPageCaller from "./Pages/FoodDrinksPage/FoodDrinksPage.jsx";
import TicketSuccessfulPage from "./Pages/TicketSuccessfulPage/TicketSuccessfulPage.jsx";
import AuthPage from "./Pages/AuthPage/AuthPage.jsx";
import ProfilePage from "./Pages/ProfilePage/ProfilePage.jsx";
import HomePage from "./Pages/HomePage/HomePage.jsx"
import AboutUs from "./Pages/AboutUs/AboutUs.jsx";
import CinemaShowtimes from "./Pages/CinemaShowtimes/CinemaShowtimes.jsx";
import PaymentPage from "./Pages/PaymentPage/PaymentPage.jsx";
import OrderConfirmation from "./Pages/OrderConfirmation/OrderConfirmation.jsx";
import CancelRefund from "./Pages/CancelRefund/CancelRefund.jsx";
import CancellationSuccess from "./Pages/CancellationSuccess/CancellationSuccess.jsx";
import TermsConditions from "./Pages/TermsConditions/TermsConditions.jsx";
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
        <Route path="/home" element={<HomePage/>}/>
        <Route path="/about" element={<AboutUs />} />
        <Route path="/cinema-showtimes" element={<CinemaShowtimes />} />
        <Route path="/ticketbooking" element={<SeatSelectionPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/cancel-refund" element={<CancelRefund />} />
        <Route path="/cancellation-success" element={<CancellationSuccess />} />
        <Route path="/terms" element={<TermsConditions />} />
        <Route path="/movies/*" element={<EventPage />} />
        <Route path="/events/*" element={<EventPage />} />
        <Route path="/games/*" element={<EventPage />} />
        <Route path="/offers/*" element={<EventPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;