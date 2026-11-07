import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import SeatSelectionPage from "./Pages/SeatSelectionPage/SeatSelectionPage";
import EventPage from "./Pages/EventPage/EventPage";
import Food_DrinksPageCaller from "./Pages/FoodDrinksPage/FoodDrinksPage.jsx";
import TicketSuccessfulPage from "./Pages/TicketSuccessfulPage/TicketSuccessfulPage.jsx";
import AuthPage from "./Pages/AuthPage/AuthPage.jsx";
import ProfilePage from "./Pages/ProfilePage/ProfilePage.jsx";
import HomePage from "./Pages/HomePage/HomePage.jsx";
import AboutUs from "./Pages/AboutUs/AboutUs.jsx";
import ContactUs from "./Pages/ContactUs/ContactUs.jsx";
import CinemaShowtimes from "./Pages/CinemaShowtimes/CinemaShowtimes.jsx";
import PaymentPage from "./Pages/PaymentPage/PaymentPage.jsx";
import OrderConfirmation from "./Pages/OrderConfirmation/OrderConfirmation.jsx";
import CancelRefund from "./Pages/CancelRefund/CancelRefund.jsx";
import CancellationSuccess from "./Pages/CancellationSuccess/CancellationSuccess.jsx";
import TermsConditions from "./Pages/TermsConditions/TermsConditions.jsx";
import ActivateEFWallet from "./Pages/ProfilePage/ActivateEFWallet.jsx";
import InTheatresPage from "./Pages/InTheatres/InTheatresPage.jsx";
import FavouritesPage from "./Pages/Favourites/FavouritesPage.jsx";
import WishlistPage from "./Pages/Wishlist/WishlistPage.jsx";
import PaymentFailed from "./Pages/PaymentFailed/PaymentFailedPage";
import HelpCenterPage from "./Pages/HelpCenter/HelpCenterPage.jsx";
import NotFound from "./Pages/NotFound.jsx";
import ServerError from "./Pages/ServerError.jsx";
import { saveAuthSession } from "./utils/authStorage.js";

function GoogleAuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    saveAuthSession({
      name: "Google User",
      email: "googleuser@gmail.com",
      phone: "9999999999",
      countryCode: "+91",
      isGoogleAuth: true,
    });
    navigate("/home", { replace: true });
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#010108] text-white flex flex-col items-center justify-center font-['Inter']">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#fcfc65] border-t-transparent" />
      <p className="mt-4 text-sm text-[#a6a6b9]">Signing in with Google...</p>
    </div>
  );
}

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
        <Route path="/" element={<AuthPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/api/auth/google" element={<GoogleAuthCallback />} />
        <Route path="/api/auth/google/callback" element={<GoogleAuthCallback />} />
        <Route path="/auth/google" element={<GoogleAuthCallback />} />
        <Route path="/auth/google/callback" element={<GoogleAuthCallback />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/wallet/activate" element={<ActivateEFWallet />} />
        <Route path="/ef-wallet-activate" element={<ActivateEFWallet />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/cinema-showtimes" element={<CinemaShowtimes />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/cancel-refund" element={<CancelRefund />} />
        <Route path="/cancellation-success" element={<CancellationSuccess />} />
        <Route path="/terms" element={<TermsConditions />} />
        <Route path="/privacy" element={<TermsConditions />} />
        <Route path="/privacy-policy" element={<TermsConditions />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/terms-of-service" element={<TermsConditions />} />
        <Route path="/faq" element={<HelpCenterPage />} />
        <Route path="/faqs" element={<HelpCenterPage />} />
        <Route path="/help" element={<HelpCenterPage />} />
        <Route path="/helpsupport" element={<HelpCenterPage />} />
        <Route path="/help-support" element={<HelpCenterPage />} />
        <Route path="/support" element={<HelpCenterPage />} />
        <Route path="/subscription" element={<ActivateEFWallet />} />
        <Route path="/trial" element={<ActivateEFWallet />} />
        <Route path="/free-trial" element={<ActivateEFWallet />} />
        <Route path="/partnerships" element={<ContactUs />} />
        <Route path="/partnership" element={<ContactUs />} />
        <Route path="/app" element={<AboutUs />} />
        <Route path="/in-theatres" element={<InTheatresPage />} />
        <Route path="/in-theaters" element={<InTheatresPage />} />
        <Route path="/in-theatre" element={<InTheatresPage />} />
        <Route path="/in-theater" element={<InTheatresPage />} />
        <Route path="/movies/in-theatres" element={<InTheatresPage />} />
        <Route path="/movies/in-theaters" element={<InTheatresPage />} />
        <Route path="/movies/in-theatre" element={<InTheatresPage />} />
        <Route path="/movies/in-theater" element={<InTheatresPage />} />
        <Route path="/theatres" element={<InTheatresPage />} />
        <Route path="/theaters" element={<InTheatresPage />} />
        <Route path="/movies/:movieSlug" element={<EventPage />} />
        <Route path="/movies/*" element={<EventPage />} />
        <Route path="/favourites" element={<FavouritesPage />} />
        <Route path="/favorites" element={<FavouritesPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/movie/*" element={<EventPage />} />
        <Route path="/event/*" element={<EventPage />} />
        <Route path="/games/*" element={<EventPage />} />
        <Route path="/offers/*" element={<EventPage />} />
        <Route path="/PaymentFailed" element={<PaymentFailed />} />
        <Route path="/payment-failed" element={<PaymentFailed />} />
        <Route path="/paymentfailed" element={<PaymentFailed />} />
        <Route path="/500" element={<ServerError />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
