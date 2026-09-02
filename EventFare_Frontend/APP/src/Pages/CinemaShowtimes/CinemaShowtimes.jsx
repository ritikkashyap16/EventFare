import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CinemaShowtimes.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

// SVG Icons
const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const LocationPinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 4, display: "inline-block", verticalAlign: "middle" }}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const FilterSlidersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="1" y1="14" x2="7" y2="14" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="17" y1="16" x2="23" y2="16" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ClockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 3, display: "inline-block", verticalAlign: "middle" }}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

import csPoster1 from "../../assets/Movieherobg.png";
import csPoster2 from "../../assets/movieheroleft.png";
import csPoster3 from "../../assets/movieheroright.png";
import csPoster4 from "../../assets/mustwatch2.png";
import csPoster5 from "../../assets/mustwatch3.png";
import csPoster6 from "../../assets/Dummyposter2.jpg";
import movieBackdrop from "../../assets/Movieherobg.png";

// High Quality Movie Posters
const F1_POSTER = csPoster1;
const F1_BACKDROP = movieBackdrop;

// Coming Soon Posters matching exact uploaded reference image
const COMING_SOON_MOVIES = [
  {
    id: 1,
    title: "The Dark Knight",
    duration: "2h 2m",
    genre: "Action, Drama",
    release: "Releases March 15, 2025",
    poster: csPoster1
  },
  {
    id: 2,
    title: "The Dark Knight",
    duration: "2h 2m",
    genre: "Action, Drama",
    release: "Releases March 15, 2025",
    poster: csPoster2
  },
  {
    id: 3,
    title: "The Dark Knight",
    duration: "2h 2m",
    genre: "Action, Drama",
    release: "Releases March 15, 2025",
    poster: csPoster3
  },
  {
    id: 4,
    title: "The Dark Knight",
    duration: "2h 2m",
    genre: "Action, Drama",
    release: "Releases March 15, 2025",
    poster: csPoster4
  },
  {
    id: 5,
    title: "The Dark Knight",
    duration: "2h 2m",
    genre: "Action, Drama",
    release: "Releases March 15, 2025",
    poster: csPoster5
  },
  {
    id: 6,
    title: "The Dark Knight",
    duration: "2h 2m",
    genre: "Action, Drama",
    release: "Releases March 15, 2025",
    poster: csPoster6
  }
];

export default function CinemaShowtimes() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState("today");
  const [selectedFormatFilter, setSelectedFormatFilter] = useState("all");

  const handleContinueBooking = () => {
    navigate("/ticketbooking");
  };

  return (
    <div className="CinemaShowtimes_cinema-showtimes-page CinemaShowtimes_all CinemaShowtimes_div">
      <Navbar />

      {/* ==========================================
          SECTION 1: MOVIE HERO BANNER BACKDROP
      ========================================== */}
      <section className="CinemaShowtimes_movie-hero-section CinemaShowtimes_all CinemaShowtimes_section">
        <div className="CinemaShowtimes_backdrop-image-container CinemaShowtimes_all CinemaShowtimes_div">
          <img src={F1_BACKDROP} alt="F1 Movie Backdrop" className="CinemaShowtimes_backdrop-img CinemaShowtimes_all CinemaShowtimes_img" />
          <div className="CinemaShowtimes_backdrop-gradient-overlay CinemaShowtimes_all CinemaShowtimes_div"></div>
        </div>

        <div className="CinemaShowtimes_movie-hero-content-wrapper CinemaShowtimes_all CinemaShowtimes_div">
          <div className="CinemaShowtimes_movie-poster-card CinemaShowtimes_all CinemaShowtimes_div">
            <img src={F1_POSTER} alt="F1 The Movie Poster" className="CinemaShowtimes_poster-img CinemaShowtimes_all CinemaShowtimes_img" />
          </div>

          <div className="CinemaShowtimes_movie-hero-info CinemaShowtimes_all CinemaShowtimes_div">
            <h1 className="CinemaShowtimes_movie-hero-title CinemaShowtimes_all CinemaShowtimes_h1">F1 The Movie</h1>

            <div className="CinemaShowtimes_movie-meta-pills CinemaShowtimes_all CinemaShowtimes_div">
              <span className="CinemaShowtimes_all CinemaShowtimes_span">2h 35m</span>
              <span className="CinemaShowtimes_meta-divider CinemaShowtimes_all CinemaShowtimes_span">|</span>
              <span className="CinemaShowtimes_all CinemaShowtimes_span">PG</span>
              <span className="CinemaShowtimes_meta-divider CinemaShowtimes_all CinemaShowtimes_span">|</span>
              <span className="CinemaShowtimes_rating-pill CinemaShowtimes_all CinemaShowtimes_span">
                <StarIcon /> 7.9
              </span>
            </div>

            <p className="CinemaShowtimes_movie-synopsis-text CinemaShowtimes_all CinemaShowtimes_p">
              Dubbed "the greatest that never was," Sonny Hayes (Brad Pitt) was FORMULA 1's most
              promising phenomenon until a sudden accident on the track nearly ended his career.
              Thirty years later, he is a formula 1 driver-for-hire when he's approached by his
              former teammate Ruben Cervantes (Javier Bardem), owner of a struggling F...
              <button className="CinemaShowtimes_btn-more-details CinemaShowtimes_all CinemaShowtimes_button">More Details</button>
            </p>

            <button className="CinemaShowtimes_btn-add-to-list CinemaShowtimes_all CinemaShowtimes_button">
              <PlusIcon />
              <span className="CinemaShowtimes_all CinemaShowtimes_span">Add to my list</span>
            </button>
          </div>
        </div>
      </section>

      <main className="CinemaShowtimes_showtimes-main-wrapper CinemaShowtimes_all CinemaShowtimes_main">
        {/* ==========================================
            SECTION 2: DATE SELECTOR BAR
        ========================================== */}
        <section className="CinemaShowtimes_date-selector-bar CinemaShowtimes_all CinemaShowtimes_section">
          <button className="CinemaShowtimes_btn-filter-icon CinemaShowtimes_all CinemaShowtimes_button">
            <FilterSlidersIcon />
            <span className="CinemaShowtimes_all CinemaShowtimes_span">Filters</span>
          </button>

          <button className="CinemaShowtimes_nav-arrow-btn CinemaShowtimes_all CinemaShowtimes_button">&lt;</button>

          <div className="CinemaShowtimes_dates-scroll-group CinemaShowtimes_all CinemaShowtimes_div">
            <button
              className={`CinemaShowtimes_date-pill ${selectedDate === "today" ? "CinemaShowtimes_active" : ""} CinemaShowtimes_all CinemaShowtimes_button`}
              onClick={() => setSelectedDate("today")}
            >
              Today
            </button>

            <button
              className={`CinemaShowtimes_date-pill ${selectedDate === "tomorrow" ? "CinemaShowtimes_active" : ""} CinemaShowtimes_all CinemaShowtimes_button`}
              onClick={() => setSelectedDate("tomorrow")}
            >
              Tomorrow
            </button>

            <button
              className={`CinemaShowtimes_date-pill ${selectedDate === "thu10" ? "CinemaShowtimes_active" : ""} CinemaShowtimes_all CinemaShowtimes_button`}
              onClick={() => setSelectedDate("thu10")}
            >
              <span className="CinemaShowtimes_day-name CinemaShowtimes_all CinemaShowtimes_span">THU</span>
              <span className="CinemaShowtimes_day-val CinemaShowtimes_all CinemaShowtimes_span">10 JUL</span>
            </button>

            <button
              className={`CinemaShowtimes_date-pill ${selectedDate === "fri11" ? "CinemaShowtimes_active" : ""} CinemaShowtimes_all CinemaShowtimes_button`}
              onClick={() => setSelectedDate("fri11")}
            >
              <span className="CinemaShowtimes_day-name CinemaShowtimes_all CinemaShowtimes_span">FRI</span>
              <span className="CinemaShowtimes_day-val CinemaShowtimes_all CinemaShowtimes_span">11 JUL</span>
            </button>

            <button
              className={`CinemaShowtimes_date-pill ${selectedDate === "sat12" ? "CinemaShowtimes_active" : ""} CinemaShowtimes_all CinemaShowtimes_button`}
              onClick={() => setSelectedDate("sat12")}
            >
              <span className="CinemaShowtimes_day-name CinemaShowtimes_all CinemaShowtimes_span">SAT</span>
              <span className="CinemaShowtimes_day-val CinemaShowtimes_all CinemaShowtimes_span">12 JUL</span>
            </button>

            <button
              className={`CinemaShowtimes_date-pill ${selectedDate === "sun13" ? "CinemaShowtimes_active" : ""} CinemaShowtimes_all CinemaShowtimes_button`}
              onClick={() => setSelectedDate("sun13")}
            >
              <span className="CinemaShowtimes_day-name CinemaShowtimes_all CinemaShowtimes_span">SUN</span>
              <span className="CinemaShowtimes_day-val CinemaShowtimes_all CinemaShowtimes_span">13 JUL</span>
            </button>

            <button
              className={`CinemaShowtimes_date-pill ${selectedDate === "mon14" ? "CinemaShowtimes_active" : ""} CinemaShowtimes_all CinemaShowtimes_button`}
              onClick={() => setSelectedDate("mon14")}
            >
              <span className="CinemaShowtimes_day-name CinemaShowtimes_all CinemaShowtimes_span">MON</span>
              <span className="CinemaShowtimes_day-val CinemaShowtimes_all CinemaShowtimes_span">14 JUL</span>
            </button>
          </div>

          <button className="CinemaShowtimes_nav-arrow-btn CinemaShowtimes_all CinemaShowtimes_button">&gt;</button>

          <button className="CinemaShowtimes_btn-calendar-icon CinemaShowtimes_all CinemaShowtimes_button">
            <CalendarIcon />
            <span className="CinemaShowtimes_all CinemaShowtimes_span">Calendar</span>
          </button>
        </section>

        {/* ==========================================
            SECTION 3: LOCATION & FORMAT FILTER ROW
        ========================================== */}
        <section className="CinemaShowtimes_location-filter-section CinemaShowtimes_all CinemaShowtimes_section">
          <div className="CinemaShowtimes_dropdowns-row CinemaShowtimes_all CinemaShowtimes_div">
            <div className="CinemaShowtimes_select-dropdown-box CinemaShowtimes_all CinemaShowtimes_div">
              <span className="CinemaShowtimes_dropdown-label CinemaShowtimes_all CinemaShowtimes_span">Select location</span>
              <div className="CinemaShowtimes_dropdown-trigger CinemaShowtimes_all CinemaShowtimes_div">
                <span className="CinemaShowtimes_all CinemaShowtimes_span">Mumbai</span>
                <ChevronDownIcon />
              </div>
            </div>

            <div className="CinemaShowtimes_select-dropdown-box CinemaShowtimes_all CinemaShowtimes_div">
              <span className="CinemaShowtimes_dropdown-label CinemaShowtimes_all CinemaShowtimes_span">Select Cinema</span>
              <div className="CinemaShowtimes_dropdown-trigger CinemaShowtimes_all CinemaShowtimes_div">
                <span className="CinemaShowtimes_all CinemaShowtimes_span">Any Cinema</span>
                <ChevronDownIcon />
              </div>
            </div>
          </div>

          <div className="CinemaShowtimes_format-tabs-row CinemaShowtimes_all CinemaShowtimes_div">
            <button
              className={`CinemaShowtimes_tab-btn ${selectedFormatFilter === "all" ? "CinemaShowtimes_active" : ""} CinemaShowtimes_all CinemaShowtimes_button`}
              onClick={() => setSelectedFormatFilter("all")}
            >
              All
            </button>
            <button
              className={`CinemaShowtimes_tab-btn ${selectedFormatFilter === "standard" ? "CinemaShowtimes_active" : ""} CinemaShowtimes_all CinemaShowtimes_button`}
              onClick={() => setSelectedFormatFilter("standard")}
            >
              Standard
            </button>
            <button
              className={`CinemaShowtimes_tab-btn ${selectedFormatFilter === "3d" ? "CinemaShowtimes_active" : ""} CinemaShowtimes_all CinemaShowtimes_button`}
              onClick={() => setSelectedFormatFilter("3d")}
            >
              3D
            </button>
          </div>
        </section>

        {/* ==========================================
            SECTION 4: THEATER CARDS LIST
        ========================================== */}
        <section className="CinemaShowtimes_theaters-list-container CinemaShowtimes_all CinemaShowtimes_section">

          {/* Theater Card 1 */}
          <div className="CinemaShowtimes_theater-card CinemaShowtimes_all CinemaShowtimes_div">
            <div className="CinemaShowtimes_theater-card-header CinemaShowtimes_all CinemaShowtimes_div">
              <div className="CinemaShowtimes_all CinemaShowtimes_div">
                <h3 className="CinemaShowtimes_theater-name CinemaShowtimes_all CinemaShowtimes_h3">Regal Gallery Place</h3>
                <p className="CinemaShowtimes_theater-address CinemaShowtimes_all CinemaShowtimes_p">
                  <LocationPinIcon /> 701 Seventh Street Northwest, Washington, DC
                </p>
              </div>
              <span className="CinemaShowtimes_distance-badge CinemaShowtimes_all CinemaShowtimes_span">0.20 mi</span>
            </div>

            <div className="CinemaShowtimes_format-subhead CinemaShowtimes_all CinemaShowtimes_div">Digital 3D</div>
            <p className="CinemaShowtimes_amenities-text CinemaShowtimes_all CinemaShowtimes_p">
              Reserved seating · Closed caption · Accessibility devices available
            </p>

            <div className="CinemaShowtimes_slots-and-cta-row CinemaShowtimes_all CinemaShowtimes_div">
              <div className="CinemaShowtimes_time-slots-group CinemaShowtimes_all CinemaShowtimes_div">
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">11:00 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">1:30 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_active-slot CinemaShowtimes_all CinemaShowtimes_button">10:30 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">10:30 PM</button>
              </div>

              <button className="CinemaShowtimes_btn-continue-cta CinemaShowtimes_all CinemaShowtimes_button" onClick={handleContinueBooking}>
                <span className="CinemaShowtimes_all CinemaShowtimes_span">Continue</span>
                <span className="CinemaShowtimes_all CinemaShowtimes_span">&gt;</span>
              </button>
            </div>
          </div>

          {/* Theater Card 2 */}
          <div className="CinemaShowtimes_theater-card CinemaShowtimes_all CinemaShowtimes_div">
            <div className="CinemaShowtimes_theater-card-header CinemaShowtimes_all CinemaShowtimes_div">
              <div className="CinemaShowtimes_all CinemaShowtimes_div">
                <h3 className="CinemaShowtimes_theater-name CinemaShowtimes_all CinemaShowtimes_h3">Regal Majestic & IMAX</h3>
                <p className="CinemaShowtimes_theater-address CinemaShowtimes_all CinemaShowtimes_p">
                  <LocationPinIcon /> 900 Ellsworth Drive, Silver Spring, MD 20910
                </p>
              </div>
              <span className="CinemaShowtimes_distance-badge CinemaShowtimes_all CinemaShowtimes_span">1.5 mi</span>
            </div>

            <div className="CinemaShowtimes_format-subhead CinemaShowtimes_all CinemaShowtimes_div">Digital 3D</div>
            <p className="CinemaShowtimes_amenities-text CinemaShowtimes_all CinemaShowtimes_p">
              Reserved seating · Closed caption · Accessibility devices available
            </p>

            <div className="CinemaShowtimes_slots-and-cta-row CinemaShowtimes_all CinemaShowtimes_div">
              <div className="CinemaShowtimes_time-slots-group CinemaShowtimes_all CinemaShowtimes_div">
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">9:30 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">12:00 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">3:10 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">5:00 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">7:20 PM</button>
              </div>

              <button className="CinemaShowtimes_btn-continue-cta CinemaShowtimes_all CinemaShowtimes_button" onClick={handleContinueBooking}>
                <span className="CinemaShowtimes_all CinemaShowtimes_span">Continue</span>
                <span className="CinemaShowtimes_all CinemaShowtimes_span">&gt;</span>
              </button>
            </div>
          </div>

          {/* Theater Card 3 */}
          <div className="CinemaShowtimes_theater-card CinemaShowtimes_all CinemaShowtimes_div">
            <div className="CinemaShowtimes_theater-card-header CinemaShowtimes_all CinemaShowtimes_div">
              <div className="CinemaShowtimes_all CinemaShowtimes_div">
                <h3 className="CinemaShowtimes_theater-name CinemaShowtimes_all CinemaShowtimes_h3">AMC Hoffman Center 22</h3>
                <p className="CinemaShowtimes_theater-address CinemaShowtimes_all CinemaShowtimes_p">
                  <LocationPinIcon /> 900 Ellsworth Drive, Silver Spring, MD 20910
                </p>
              </div>
              <span className="CinemaShowtimes_distance-badge CinemaShowtimes_all CinemaShowtimes_span">3.5 mi</span>
            </div>

            <div className="CinemaShowtimes_format-subhead CinemaShowtimes_all CinemaShowtimes_div">Standard</div>
            <p className="CinemaShowtimes_amenities-text CinemaShowtimes_all CinemaShowtimes_p">
              Reserved seating · Closed caption · Accessibility devices available
            </p>

            <div className="CinemaShowtimes_slots-and-cta-row CinemaShowtimes_all CinemaShowtimes_div">
              <div className="CinemaShowtimes_time-slots-group CinemaShowtimes_all CinemaShowtimes_div">
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">11:50 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">2:00 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">5:00 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">7:30 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">9:00 PM</button>
              </div>

              <button className="CinemaShowtimes_btn-continue-cta CinemaShowtimes_all CinemaShowtimes_button" onClick={handleContinueBooking}>
                <span className="CinemaShowtimes_all CinemaShowtimes_span">Continue</span>
                <span className="CinemaShowtimes_all CinemaShowtimes_span">&gt;</span>
              </button>
            </div>
          </div>

          {/* Theater Card 4 */}
          <div className="CinemaShowtimes_theater-card CinemaShowtimes_all CinemaShowtimes_div">
            <div className="CinemaShowtimes_theater-card-header CinemaShowtimes_all CinemaShowtimes_div">
              <div className="CinemaShowtimes_all CinemaShowtimes_div">
                <h3 className="CinemaShowtimes_theater-name CinemaShowtimes_all CinemaShowtimes_h3">Regal Majestic & IMAX</h3>
                <p className="CinemaShowtimes_theater-address CinemaShowtimes_all CinemaShowtimes_p">
                  <LocationPinIcon /> 900 Ellsworth Drive, Silver Spring, MD 20910
                </p>
              </div>
              <span className="CinemaShowtimes_distance-badge CinemaShowtimes_all CinemaShowtimes_span">7 mi</span>
            </div>

            <div className="CinemaShowtimes_format-subhead CinemaShowtimes_all CinemaShowtimes_div">Digital 3D</div>
            <p className="CinemaShowtimes_amenities-text CinemaShowtimes_all CinemaShowtimes_p">
              Reserved seating · Closed caption · Accessibility devices available
            </p>

            <div className="CinemaShowtimes_slots-and-cta-row CinemaShowtimes_all CinemaShowtimes_div">
              <div className="CinemaShowtimes_time-slots-group CinemaShowtimes_all CinemaShowtimes_div">
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">9:30 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">12:00 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">3:10 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">5:00 PM</button>
                <button className="CinemaShowtimes_slot-pill CinemaShowtimes_all CinemaShowtimes_button">7:20 PM</button>
              </div>

              <button className="CinemaShowtimes_btn-continue-cta CinemaShowtimes_all CinemaShowtimes_button" onClick={handleContinueBooking}>
                <span className="CinemaShowtimes_all CinemaShowtimes_span">Continue</span>
                <span className="CinemaShowtimes_all CinemaShowtimes_span">&gt;</span>
              </button>
            </div>
          </div>

        </section>

        {/* ==========================================
            SECTION 5: COMING SOON CAROUSEL
        ========================================== */}
        <section className="CinemaShowtimes_coming-soon-section CinemaShowtimes_all CinemaShowtimes_section">
          <div className="CinemaShowtimes_coming-soon-header CinemaShowtimes_all CinemaShowtimes_div">
            <h2 className="CinemaShowtimes_all CinemaShowtimes_h2">Coming Soon</h2>
            <button className="CinemaShowtimes_btn-view-all CinemaShowtimes_all CinemaShowtimes_button">
              <span className="CinemaShowtimes_all CinemaShowtimes_span">View all</span>
              <span className="CinemaShowtimes_all CinemaShowtimes_span">&gt;</span>
            </button>
          </div>

          <div className="CinemaShowtimes_coming-soon-grid CinemaShowtimes_all CinemaShowtimes_div">
            {COMING_SOON_MOVIES.map((movie) => (
              <div key={movie.id} className="CinemaShowtimes_coming-movie-card CinemaShowtimes_all CinemaShowtimes_div">
                <div className="CinemaShowtimes_movie-poster-wrap CinemaShowtimes_all CinemaShowtimes_div">
                  <img src={movie.poster} alt={movie.title} className="CinemaShowtimes_cs-poster-img CinemaShowtimes_all CinemaShowtimes_img" />
                </div>
                <div className="CinemaShowtimes_coming-movie-info CinemaShowtimes_all CinemaShowtimes_div">
                  <div className="CinemaShowtimes_cs-header-title-row CinemaShowtimes_all CinemaShowtimes_div">
                    <h4 className="CinemaShowtimes_cs-movie-title CinemaShowtimes_all CinemaShowtimes_h4">{movie.title}</h4>
                    <span className="CinemaShowtimes_cs-duration CinemaShowtimes_all CinemaShowtimes_span">
                      <ClockIcon /> {movie.duration}
                    </span>
                  </div>
                  <div className="CinemaShowtimes_cs-genre CinemaShowtimes_all CinemaShowtimes_div">{movie.genre}</div>
                  <div className="CinemaShowtimes_cs-release CinemaShowtimes_all CinemaShowtimes_div">{movie.release}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

