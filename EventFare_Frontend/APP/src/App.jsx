import { BrowserRouter, Routes, Route } from "react-router-dom";
import SeatSelectionPage from "./Pages/SeatSelectionPage/SeatSelectionPage";
import EventPage from "./Pages/EventPage/EventPage";
import Food_DrinksPageCaller from "./Pages/FoodDrinksPage/FoodDrinksPage.jsx";
import TicketSuccessfulPage from "./Pages/TicketSuccessfulPage/TicketSuccessfulPage.jsx";
import AuthPage from "./Pages/AuthPage/AuthPage.jsx";
import ProfilePage from "./Pages/ProfilePage/ProfilePage.jsx";
import HomePage from "./Pages/HomePage/HomePage.jsx"
import AboutUs from "./Pages/AboutUs/AboutUs.jsx";
import ContactUs from "./Pages/ContactUs/ContactUs.jsx";
import CinemaShowtimes from "./Pages/CinemaShowtimes/CinemaShowtimes.jsx";
import PaymentPage from "./Pages/PaymentPage/PaymentPage.jsx";
import OrderConfirmation from "./Pages/OrderConfirmation/OrderConfirmation.jsx";
import CancelRefund from "./Pages/CancelRefund/CancelRefund.jsx";
import CancellationSuccess from "./Pages/CancellationSuccess/CancellationSuccess.jsx";
import TermsConditions from "./Pages/TermsConditions/TermsConditions.jsx";
import PaymentFailed from "./Pages/PaymentFailed/PaymentFailedPage";
import FavouritesPage from "./Pages/SavedMovies/FavouritesPage.jsx";
import WishlistPage from "./Pages/SavedMovies/WishlistPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/movie/:movieSlug" element={<EventPage />} />
        <Route path="/movie/:movieSlug/showtimes" element={<CinemaShowtimes />} />
        <Route path="/movie/:movieSlug/seat/:seatSlug" element={<SeatSelectionPage />} />
        <Route path="/movie/:movieSlug/seat/:seatSlug/food-and-drinks" element={<Food_DrinksPageCaller />} />
        <Route path="/movie/:movieSlug/seat/:seatSlug/food-and-drinks/payment" element={<PaymentPage />} />
        <Route path="/movie/:movieSlug/seat/:seatSlug/food-and-drinks/payment/ticket" element={<TicketSuccessfulPage />} />
        <Route path="/event/:eventSlug" element={<EventPage />} />
        <Route path="/event/:eventSlug/showtimes" element={<CinemaShowtimes />} />
        <Route path="/event/:eventSlug/seat/:seatSlug" element={<SeatSelectionPage />} />
        <Route path="/event/:eventSlug/seat/:seatSlug/food-and-drinks" element={<Food_DrinksPageCaller />} />
        <Route path="/event/:eventSlug/seat/:seatSlug/food-and-drinks/payment" element={<PaymentPage />} />
        <Route path="/event/:eventSlug/seat/:seatSlug/food-and-drinks/payment/ticket" element={<TicketSuccessfulPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/home" element={<HomePage/>}/>
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/cinema-showtimes" element={<CinemaShowtimes />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/cancel-refund" element={<CancelRefund />} />
        <Route path="/cancellation-success" element={<CancellationSuccess />} />
        <Route path="/terms" element={<TermsConditions />} />
        <Route path="/movie/*" element={<EventPage />} />
        <Route path="/event/*" element={<EventPage />} />
        <Route path="/games/*" element={<EventPage />} />
        <Route path="/offers/*" element={<EventPage />} />
        <Route path="PaymentFailed" element={<PaymentFailed/>} />
        <Route path="/favourites" element={<FavouritesPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;