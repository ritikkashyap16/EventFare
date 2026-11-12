# 🎟️ EventFare Frontend — Comprehensive Project Documentation

## 1. Project Overview
**EventFare** is a modern, high-performance web application designed for booking movie tickets, concert passes, and entertainment events. It features a cinema-grade dark luxury aesthetic (`#010108`, `#121217`, `#fcee54`), interactive seating charts, add-on food & beverage customization, multi-gateway payments (UPI, Cards, Net Banking, Wallets, 7-Bank EMI, and Pay Later), EF Coins rewards, and digital ticket issuance.

---

## 2. Technology Stack & Dependencies

| Category | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Core Framework** | React | `^19.2.8` | Component-based UI library (latest React 19) |
| **DOM Renderer** | React DOM | `^19.2.8` | DOM rendering and hydration |
| **Build Tool & Bundler** | Vite | `^8.2.0` | Ultra-fast HMR and production bundling |
| **Routing** | React Router DOM | `^7.18.2` | Client-side declarative routing and URL parameters |
| **Styling & CSS** | Tailwind CSS | `^4.3.3` | Utility-first styling engine with `@tailwindcss/vite` |
| **UI Components & Icons** | Lucide React | `^1.28.0` | Primary lightweight SVG icon set |
| **Secondary Icons** | React Icons | `^5.7.0` | Additional brand and financial logos |
| **MUI Components** | Material UI (`@mui/material`) | `^9.2.0` | Select Material design primitives |
| **MUI Icons** | `@mui/icons-material` | `^9.2.0` | Material design icons |
| **CSS-in-JS Engine** | Emotion (`@emotion/react`, `@emotion/styled`) | `^11.14.0` | Dynamic style injection for MUI |
| **Sliders & Carousel** | Swiper | `^14.2.0` | Touch-enabled responsive movie carousels |
| **HTTP Client** | Axios | `^1.19.0` | Promise-based HTTP client for API communications |
| **Code Quality** | ESLint | `^10.8.0` | Code linting and style enforcement |

---

## 3. Application Routing & URL Redirection Matrix

All routes are declared in [`App.jsx`](./src/App.jsx). Below is the comprehensive URL map showing the component loaded, route parameters, aliases, and post-action redirects:

### A. Authentication & Onboarding
| URL Path | Component | Alias / Fallback Routes | Description & Redirection Flow |
| :--- | :--- | :--- | :--- |
| `/` | `AuthPage (initialCard="signin")` | `/login`, `/signin`, `/auth` | Root landing page defaults to phone login. Upon OTP verification and profile save, redirects to `/home`. |
| `/signup` | `AuthPage (initialCard="signup")` | `/register` | Direct link to registration card. On submit or skip, redirects to `/home`. |
| `/api/auth/google` | `GoogleAuthCallback` | `/api/auth/google/callback`, `/auth/google`, `/auth/google/callback` | OAuth redirect listener. Creates mock Google user session in `localStorage` and redirects to `/home`. |

### B. Core Entertainment Discovery
| URL Path | Component | Alias Routes | Description & Redirection Flow |
| :--- | :--- | :--- | :--- |
| `/home` | `HomePage` | — | Main dashboard: Hero banner carousel, category tabs, In-Theatres slider, AI assistant button, and search. Clicking a movie redirects to `/movie/:movieSlug`. |
| `/in-theatres` | `InTheatresPage` | `/in-theaters`, `/in-theatre`, `/theatres`, `/theaters`, `/movies/in-theatres` | Full catalog of currently playing movies with genre, format, and language filters. |
| `/movie/:movieSlug` | `EventPage` | `/movies/:movieSlug`, `/event/:eventSlug`, `/events/:eventSlug`, `/movies`, `/events` | Movie/event detail view: synopsis, cast/crew, ratings, trailer. "Book Tickets" CTA redirects to showtimes. |

### C. End-to-End Booking Funnel (Parameterized & Direct)
| Step # | URL Path | Component | Aliases | Redirection Trigger |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `/movie/:movieSlug/showtimes` | `CinemaShowtimes` | `/cinema-showtimes`, `/showtimes`, `/cinemas` | Select date, cinema hall, and showtime badge ➔ redirects to **Seat Selection**. |
| **2** | `/movie/:movieSlug/seat/:seatSlug` | `SeatSelectionPage` | `/seats`, `/seat`, `/seat-selection`, `/seat-booking` | Interactive seat grid (Recliner, Prime, Classic). Clicking "Select Food & Drinks" ➔ redirects to **Food & Drinks**. |
| **3** | `/movie/:movieSlug/seat/:seatSlug/food-and-drinks` | `Food_DrinksPageCaller` | `/food-and-drinks`, `/food-drinks`, `/food`, `/drinks` | Add combos, beverages, snacks. Clicking "Proceed to Payment" or "Skip" ➔ redirects to **Payment Page**. |
| **4** | `/movie/:movieSlug/seat/:seatSlug/food-and-drinks/payment` | `PaymentPage` | `/payment`, `/checkout`, `/pay` | Stepper Step 3 (Payment). Redeem EF coins, apply coupon, choose from 6 payment methods. On "Pay" ➔ redirects to **Ticket Confirmation**. On cancel/failure ➔ redirects to `/payment-failed`. |
| **5** | `/movie/:movieSlug/seat/:seatSlug/food-and-drinks/payment/ticket` | `TicketSuccessfulPage` | `/ticket`, `/ticket-success`, `/ticket-successful`, `/order-confirmation` | Confirmed ticket with QR code, booking ID, seat details, and PDF download button. |
| **Fail**| `/payment-failed` | `PaymentFailed` | `/PaymentFailed`, `/paymentfailed`, `/payment-failure` | Displayed when a transaction fails or is rejected. Provides retry button redirecting back to `/payment`. |

### D. User Account & Profile Subpages
| URL Path | Component | Query / Prop Mode | Description |
| :--- | :--- | :--- | :--- |
| `/profile` | `ProfilePage` | Default Tab | User profile overview with sidebar navigation. |
| `/my-account` | `ProfilePage` | `defaultPage="MyAccount"` | View and edit personal information (name, email, phone). |
| `/my-tickets` | `ProfilePage` | `defaultPage="MyTickets"` | Active bookings, past movie history, and download receipt option. |
| `/wallet` | `ProfilePage` | `defaultPage="EFWallet"` | EF Coins balance (e.g. 199 Coins = ₹199), coin ledger, and transaction log. |
| `/wallet/activate` | `ActivateEFWallet` | `/subscription`, `/trial` | EventFare VIP membership / EF Wallet pass activation screen. |
| `/refer-and-earn` | `ProfilePage` | `defaultPage="ReferAndEarn"` | Referral code sharing, invite status, and earned credits. |
| `/settings` | `ProfilePage` | `defaultPage="Settings"` | Account preferences, notifications, and security settings. |

### E. Bookmarks, Wishlists & Favorites
| URL Path | Component | Storage Key | Description |
| :--- | :--- | :--- | :--- |
| `/favourites` | `FavouritesPage` | `ef_favourites` | User's favorite artists, performers, and movies. |
| `/wishlist` | `WishlistPage` | `ef_wishlist` | Upcoming movies bookmarked for future ticket sales. |
| `/saved-movies` | `SavedMoviesPage` | `ef_favourites` | Unified grid view for all bookmarked movies and concerts. |

### F. Cancellation & Refunds
| URL Path | Component | Description & Redirection Flow |
| :--- | :--- | :--- |
| `/cancel-refund` | `CancelRefund` | Input booking ID, view cancellation policies and refund deductions. "Confirm Cancellation" redirects to `/cancellation-success`. |
| `/cancellation-success`| `CancellationSuccess`| Success state confirming refund amount and bank turnaround time (3–5 business days). |

### G. Legal, Informational & Error Pages
| URL Path | Component | Description |
| :--- | :--- | :--- |
| `/about`, `/about-us` | `AboutUs` | Company mission, stats, leadership, mobile app download links. |
| `/contact`, `/contact-us` | `ContactUs` | Customer care form, headquarters address, and corporate inquiries. |
| `/help`, `/faq`, `/support`| `HelpCenterPage` | Searchable FAQ database, instant chat support, and ticketing issue resolution. |
| `/terms`, `/privacy` | `TermsConditions` | Legal terms of service, privacy policy, and booking conditions. |
| `/500` | `ServerError` | Server error fallback view. |
| `*` (Catch-all) | `NotFound` | Custom 404 page with animated illustration and "Go to Home" button. |

---

## 4. End-to-End User Booking Flow Diagram

```mermaid
flowchart TD
    A["Auth (/login)"] -->|OTP or Skip| B["Home (/home)"]
    B -->|Select Movie| C["Movie Details (/movie/:slug)"]
    C -->|Click Book Tickets| D["Cinema Showtimes (/showtimes)"]
    D -->|Select Time & Hall| E["Seat Selection (/seats)"]
    E -->|Select Seats & Proceed| F["Food & Drinks (/food-and-drinks)"]
    F -->|Choose Extras or Skip| G["Payment Page (/payment)"]
    
    subgraph Payment Methods
        G1["UPI (GPay / PhonePe / Paytm)"]
        G2["Cards (Debit / Credit)"]
        G3["Net Banking"]
        G4["Wallets (Apple / Amazon Pay)"]
        G5["EMI (7 Banks: SBI, HDFC, ICICI...)"]
        G6["Pay Later (Simpl, LazyPay)"]
    end
    
    G --> G1 & G2 & G3 & G4 & G5 & G6
    
    G -->|Payment Successful| H["Ticket Confirmed (/ticket)"]
    G -->|Payment Failed / Cancelled| I["Payment Failed (/payment-failed)"]
    I -->|Retry Payment| G
    
    H -->|View In Profile| J["My Tickets (/my-tickets)"]
    J -->|Cancel Booking| K["Cancellation & Refund (/cancel-refund)"]
    K -->|Refund Processed| L["Cancellation Success (/cancellation-success)"]
```

---

## 5. Directory Structure & Key Files

```text
EventFare_Frontend/
├── APP/
│   ├── public/
│   │   └── images/              # Static banners, icons, movies, avatars
│   ├── src/
│   │   ├── assets/              # Illustrations, food items, poster art
│   │   ├── components/
│   │   │   ├── Footer/          # Global footer links and social handles
│   │   │   ├── Navbar/          # Search bar, location picker, profile avatar
│   │   │   ├── PaymentMethods/  # Payment accordions & bank vector logos
│   │   │   ├── ProgressBar/     # Step indicator for booking flows
│   │   │   └── OtpInput.jsx     # 4/6-digit numeric OTP inputs
│   │   ├── Pages/
│   │   │   ├── AboutUs/         # Company story, statistics, app showcase
│   │   │   ├── AuthPage/        # Multi-stage login, signup & OTP dialogs
│   │   │   ├── CancellationSuccess/
│   │   │   ├── CancelRefund/    # Refund calculations & cancellation form
│   │   │   ├── CinemaShowtimes/ # Dates slider, hall listing, showtime slots
│   │   │   ├── ContactUs/       # Partnership & support inquiry forms
│   │   │   ├── EventPage/       # Movie hero, cast, reviews, booking CTA
│   │   │   ├── Favourites/      # Bookmarked events and artists
│   │   │   ├── FoodDrinksPage/  # Menu catalog, snacks counters, extras total
│   │   │   ├── HelpCenter/      # FAQ accordions & customer care
│   │   │   ├── HomePage/        # Trending carousel, genres, AI assistant
│   │   │   ├── InTheatres/      # Filterable cinema listings
│   │   │   ├── OrderConfirmation/
│   │   │   ├── PaymentFailed/   # Error handling & payment retry screen
│   │   │   ├── PaymentPage/     # 2-col checkout, stepper, coupon engine
│   │   │   ├── ProfilePage/     # Account, Wallet, Refer, My Tickets tabs
│   │   │   ├── SavedMovies/     # Saved movies collection
│   │   │   ├── SeatSelectionPage/ # Interactive SVG/grid seat selection
│   │   │   ├── TermsConditions/ # Legal policies and disclaimers
│   │   │   ├── TicketSuccessfulPage/ # Printable digital ticket with QR
│   │   │   ├── Wishlist/        # Upcoming releases wishlist
│   │   │   ├── NotFound.jsx     # Custom 404 page
│   │   │   └── ServerError.jsx  # Custom 500 page
│   │   ├── utils/
│   │   │   ├── authStorage.js   # Session persistence, phone login & wallet activation
│   │   │   └── listStorage.js   # Favourites & wishlist custom events listener
│   │   ├── App.jsx              # Central router configuration
│   │   ├── index.css            # Tailwind directives & global font definitions
│   │   └── main.jsx             # React 19 root mounting
│   ├── package.json             # NPM dependencies & scripts
│   └── vite.config.js           # Vite plugins & configuration
└── package.json                 # Workspace root package definition
```

---

## 6. Key Architecture Features & State Management

### 1. Offline & Local Storage Persistence
- **Authentication Session (`authStorage.js`)**:
  - `SESSION_KEY = "eventfare.auth.session"`
  - `USERS_KEY = "eventfare.auth.users"`
  - Automatically preserves active user credentials, phone authentication, and wallet VIP activation flags across refreshes without requiring external database calls during testing.
- **Lists & Bookmarks (`listStorage.js`)**:
  - Uses reactive browser custom events (`ef-lists-changed`) so adding a movie to favorites on `HomePage` instantly updates the `FavouritesPage` and `Navbar` badge without page reloads.

### 2. Header & Authentication State Management (`Navbar.jsx`)
- **Dynamic "Sign in" Visibility**:
  - When `isLoggedIn` is `true` (`Boolean(session)`), the "Sign in" button is automatically hidden from both the desktop navigation bar and the mobile drawer.
  - The "Sign in" CTA is only displayed when the user is logged out (`!isLoggedIn`).
- **User Initial Letter Avatar**:
  - When logged in, the profile avatar automatically derives the user's initial: `(session?.name || session?.fullName || "User").trim().charAt(0).toUpperCase()`.
  - By default, it renders a sleek circular badge with the uppercase first letter styled in the brand's signature gold/yellow `#deb03b`.
  - If the user has edited or set a custom profile image (`session.avatar || session.profileImage || session.photoURL`), their custom photo is displayed.
  - When logged out, the default circular outline `UserIcon` SVG is shown.
  - Standardized across all headers: `Navbar.jsx`, `AboutUs.jsx`, `TermsConditions.jsx`, `FavouritesPage.jsx`, `WishlistPage.jsx`, and `InTheatresPage.jsx`.

### 3. Payment Page Engine (`PaymentPage.jsx` & `PaymentMethods.jsx`)
- **Top Stepper**: 4 stages (`Seat` ➔ `Food & Drink` ➔ `Payment` ➔ `Ticket`) with continuous centered track lines matching design specifications.
- **EF Coins Redemption**: 199 EF Coins = ₹199 discount toggle.
- **Coupon Discount Engine**: Supports fixed discounts (e.g., `UPI150`, `MOVIE20`, `WELCOME10`) with validation and instant order total recalculation.
- **7-Bank Official EMI Section**: Dedicated `24x24px` vector badges for SBI, HDFC, ICICI, Axis, Bank of Baroda, Canara Bank, and Union Bank with "No-cost 3mo & 6mo" offers.

---

## 7. Recent UI/UX Enhancements & Design Alignment

1. **Header & Navigation Streamlining**:
   - Cleaned up navbar elements by removing "In Theatres" to prioritize core navigation: `Search`, `Home`, `Events`, `Artist`, `Info` (with dropdown for *About Us* and *Terms & Conditions*), and `Profile`.
   - Integrated post-sign-in dynamic state: hides "Sign in" and displays user name initial avatar.
2. **About Us Hero Section Alignment**:
   - Headline styled as `"We make every moment count."` with `"moment count."` in `#fcee54` yellow.
   - Lead description added for brand identity.
   - Rectangular CTA buttons (`rounded-xl` / `12px` border-radius) matching design mockup (`Explore Events` in `#deb03b` gold and `For Organizers ↗` in clean bordered dark style).
3. **Payment Flow & EMI Accordion Enhancements**:
   - Stepper alignment matching cinema booking reference.
   - High-fidelity 7-bank EMI grid with consistent `24x24px` logo dimensions and plan card selections.

---

## 8. Build & Execution Commands

```bash
# 1. Install dependencies
npm --prefix APP install

# 2. Start local development server (Vite HMR)
npm --prefix APP run dev

# 3. Compile production distribution bundle
npm --prefix APP run build

# 4. Preview production build locally
npm --prefix APP run preview
```
