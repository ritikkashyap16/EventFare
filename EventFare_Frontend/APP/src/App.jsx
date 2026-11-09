import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import SeatSelectionPage from "./Pages/SeatSelectionPage/SeatSelectionPage.jsx";
import EventPage from "./Pages/EventPage/EventPage.jsx";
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
import SavedMoviesPage from "./Pages/SavedMovies/SavedMoviesPage.jsx";
import PaymentFailed from "./Pages/PaymentFailed/PaymentFailedPage.jsx";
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
        {/* Core Home & Auth */}
        <Route path="/" element={<AuthPage initialCard="signin" />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/login" element={<AuthPage initialCard="signin" />} />
        <Route path="/signin" element={<AuthPage initialCard="signin" />} />
        <Route path="/signup" element={<AuthPage initialCard="signup" />} />
        <Route path="/register" element={<AuthPage initialCard="signup" />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/api/auth/google" element={<GoogleAuthCallback />} />
        <Route path="/api/auth/google/callback" element={<GoogleAuthCallback />} />
        <Route path="/auth/google" element={<GoogleAuthCallback />} />
        <Route path="/auth/google/callback" element={<GoogleAuthCallback />} />

        {/* Movies, Events & Booking Funnel (Parameterized) */}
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

        {/* Direct / Standalone Booking Step Routes */}
        <Route path="/cinema-showtimes" element={<CinemaShowtimes />} />
        <Route path="/showtimes" element={<CinemaShowtimes />} />
        <Route path="/cinemas" element={<CinemaShowtimes />} />
        <Route path="/seats" element={<SeatSelectionPage />} />
        <Route path="/seat" element={<SeatSelectionPage />} />
        <Route path="/seat-selection" element={<SeatSelectionPage />} />
        <Route path="/seat-booking" element={<SeatSelectionPage />} />
        <Route path="/movie/:movieSlug/seat" element={<SeatSelectionPage />} />
        <Route path="/event/:eventSlug/seat" element={<SeatSelectionPage />} />
        <Route path="/food-and-drinks" element={<Food_DrinksPageCaller />} />
        <Route path="/food-drinks" element={<Food_DrinksPageCaller />} />
        <Route path="/food" element={<Food_DrinksPageCaller />} />
        <Route path="/drinks" element={<Food_DrinksPageCaller />} />
        <Route path="/movie/:movieSlug/food-and-drinks" element={<Food_DrinksPageCaller />} />
        <Route path="/event/:eventSlug/food-and-drinks" element={<Food_DrinksPageCaller />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/checkout" element={<PaymentPage />} />
        <Route path="/pay" element={<PaymentPage />} />
        <Route path="/movie/:movieSlug/payment" element={<PaymentPage />} />
        <Route path="/event/:eventSlug/payment" element={<PaymentPage />} />
        <Route path="/ticket" element={<TicketSuccessfulPage />} />
        <Route path="/ticket-success" element={<TicketSuccessfulPage />} />
        <Route path="/ticket-successful" element={<TicketSuccessfulPage />} />
        <Route path="/ticketsuccess" element={<TicketSuccessfulPage />} />
        <Route path="/ticketsuccessful" element={<TicketSuccessfulPage />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/order-summary" element={<OrderConfirmation />} />
        <Route path="/order" element={<OrderConfirmation />} />

        {/* Cancellation & Refund */}
        <Route path="/cancel-refund" element={<CancelRefund />} />
        <Route path="/cancel" element={<CancelRefund />} />
        <Route path="/refund" element={<CancelRefund />} />
        <Route path="/cancel-ticket" element={<CancelRefund />} />
        <Route path="/cancellation-success" element={<CancellationSuccess />} />
        <Route path="/cancellation-successful" element={<CancellationSuccess />} />

        {/* Payment Failed */}
        <Route path="/PaymentFailed" element={<PaymentFailed />} />
        <Route path="/payment-failed" element={<PaymentFailed />} />
        <Route path="/paymentfailed" element={<PaymentFailed />} />
        <Route path="/payment-failure" element={<PaymentFailed />} />

        {/* Profile & Subpages */}
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/my-account" element={<ProfilePage defaultPage="MyAccount" />} />
        <Route path="/account" element={<ProfilePage defaultPage="MyAccount" />} />
        <Route path="/my-tickets" element={<ProfilePage defaultPage="MyTickets" />} />
        <Route path="/tickets" element={<ProfilePage defaultPage="MyTickets" />} />
        <Route path="/wallet" element={<ProfilePage defaultPage="EFWallet" />} />
        <Route path="/ef-wallet" element={<ProfilePage defaultPage="EFWallet" />} />
        <Route path="/wallet/activate" element={<ActivateEFWallet />} />
        <Route path="/ef-wallet-activate" element={<ActivateEFWallet />} />
        <Route path="/wallet-activate" element={<ActivateEFWallet />} />
        <Route path="/refer-and-earn" element={<ProfilePage defaultPage="ReferAndEarn" />} />
        <Route path="/refer" element={<ProfilePage defaultPage="ReferAndEarn" />} />
        <Route path="/settings" element={<ProfilePage defaultPage="Settings" />} />

        {/* In Theatres */}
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

        {/* Favourites, Wishlist & Saved Movies */}
        <Route path="/favourites" element={<FavouritesPage />} />
        <Route path="/favorites" element={<FavouritesPage />} />
        <Route path="/favourite" element={<FavouritesPage />} />
        <Route path="/favorite" element={<FavouritesPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/wishlists" element={<WishlistPage />} />
        <Route path="/saved-movies" element={<SavedMoviesPage type="favourites" title="Saved Movies" subtitle="All your saved movies, events, and concerts." />} />
        <Route path="/saved" element={<SavedMoviesPage type="favourites" title="Saved Movies" subtitle="All your saved movies, events, and concerts." />} />

        {/* General Exploration, Events, Movies, Games, Offers */}
        <Route path="/movies/:movieSlug" element={<EventPage />} />
        <Route path="/events/:eventSlug" element={<EventPage />} />
        <Route path="/movie/*" element={<EventPage />} />
        <Route path="/movies/*" element={<EventPage />} />
        <Route path="/movies" element={<EventPage />} />
        <Route path="/movie" element={<EventPage />} />
        <Route path="/event/*" element={<EventPage />} />
        <Route path="/events/*" element={<EventPage />} />
        <Route path="/events" element={<EventPage />} />
        <Route path="/event" element={<EventPage />} />
        <Route path="/games/*" element={<EventPage />} />
        <Route path="/games" element={<EventPage />} />
        <Route path="/game/*" element={<EventPage />} />
        <Route path="/offers/*" element={<EventPage />} />
        <Route path="/offers" element={<EventPage />} />
        <Route path="/offer/*" element={<EventPage />} />

        {/* Information, Support, Subscriptions & Company */}
        <Route path="/about" element={<AboutUs />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/partnerships" element={<ContactUs />} />
        <Route path="/partnership" element={<ContactUs />} />
        <Route path="/app" element={<AboutUs />} />
        <Route path="/faq" element={<HelpCenterPage />} />
        <Route path="/faqs" element={<HelpCenterPage />} />
        <Route path="/help" element={<HelpCenterPage />} />
        <Route path="/helpsupport" element={<HelpCenterPage />} />
        <Route path="/help-support" element={<HelpCenterPage />} />
        <Route path="/support" element={<HelpCenterPage />} />
        <Route path="/help-center" element={<HelpCenterPage />} />
        <Route path="/helpcenter" element={<HelpCenterPage />} />
        <Route path="/terms" element={<TermsConditions />} />
        <Route path="/privacy" element={<TermsConditions />} />
        <Route path="/privacy-policy" element={<TermsConditions />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/terms-of-service" element={<TermsConditions />} />
        <Route path="/terms-and-conditions" element={<TermsConditions />} />
        <Route path="/termsandconditions" element={<TermsConditions />} />
        <Route path="/subscription" element={<ActivateEFWallet />} />
        <Route path="/trial" element={<ActivateEFWallet />} />
        <Route path="/free-trial" element={<ActivateEFWallet />} />

        {/* Errors & Fallback */}
        <Route path="/500" element={<ServerError />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
