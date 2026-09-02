import "./AboutUs.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";



const SparkleIcon = ({ color = "#ffff4a" }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20M2 12h20M6 6l12 12M6 18L18 6" />
  </svg>
);

const ArrowUpRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const PlayIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

export default function AboutUs() {
  return (
    <div className="AboutUs_about-us-page AboutUs_all AboutUs_div">
      {/* Background Glow Overlay */}
      <div className="AboutUs_about-bg-glow AboutUs_all AboutUs_div"></div>

      <Navbar />

      <main className="AboutUs_about-main-content AboutUs_all AboutUs_main">
        
        <section className="AboutUs_about-hero-section AboutUs_all AboutUs_section">
          <div className="AboutUs_story-pill-badge AboutUs_all AboutUs_div">
            <SparkleIcon color="#ffff4a" />
            <span className="AboutUs_all AboutUs_span">OUR STORY</span>
          </div>

          <h1 className="AboutUs_about-hero-title AboutUs_all AboutUs_h1">
            We make every <br />
            <span className="AboutUs_yellow-gradient-text AboutUs_all AboutUs_span">moment count.</span>
          </h1>

          <p className="AboutUs_about-hero-description AboutUs_all AboutUs_p">
            EventsFare is a gateway to unforgettable experiences — connecting passionate
            organizers with people who live for great events.
          </p>

          <div className="AboutUs_about-hero-cta-group AboutUs_all AboutUs_div">
            <button className="AboutUs_btn-yellow-explore AboutUs_all AboutUs_button">
              <PlayIcon />
              <span className="AboutUs_all AboutUs_span">Explore Events</span>
            </button>
            <button className="AboutUs_btn-dark-organizers AboutUs_all AboutUs_button">
              <span className="AboutUs_all AboutUs_span">For Organizers</span>
              <ArrowUpRight />
            </button>
          </div>
        </section>

        <section className="AboutUs_about-stats-grid AboutUs_all AboutUs_section">
          <div className="AboutUs_stat-card AboutUs_all AboutUs_div">
            <div className="AboutUs_stat-icon-wrap AboutUs_yellow-bg AboutUs_all AboutUs_div">🏷️</div>
            <div className="AboutUs_stat-info AboutUs_all AboutUs_div">
              <h3 className="AboutUs_all AboutUs_h3">2M+</h3>
              <p className="AboutUs_all AboutUs_p">Tickets Sold</p>
            </div>
          </div>

          <div className="AboutUs_stat-card AboutUs_all AboutUs_div">
            <div className="AboutUs_stat-icon-wrap AboutUs_cyan-bg AboutUs_all AboutUs_div">👥</div>
            <div className="AboutUs_stat-info AboutUs_all AboutUs_div">
              <h3 className="AboutUs_all AboutUs_h3">50K+</h3>
              <p className="AboutUs_all AboutUs_p">Events Hosted</p>
            </div>
          </div>

          <div className="AboutUs_stat-card AboutUs_all AboutUs_div">
            <div className="AboutUs_stat-icon-wrap AboutUs_gold-bg AboutUs_all AboutUs_div">⭐</div>
            <div className="AboutUs_stat-info AboutUs_all AboutUs_div">
              <h3 className="AboutUs_all AboutUs_h3">500+</h3>
              <p className="AboutUs_all AboutUs_p">Cities Covered</p>
            </div>
          </div>

          <div className="AboutUs_stat-card AboutUs_all AboutUs_div">
            <div className="AboutUs_stat-icon-wrap AboutUs_green-bg AboutUs_all AboutUs_div">💛</div>
            <div className="AboutUs_stat-info AboutUs_all AboutUs_div">
              <h3 className="AboutUs_all AboutUs_h3">98%</h3>
              <p className="AboutUs_all AboutUs_p">Satisfaction Rate</p>
            </div>
          </div>
        </section>

      
        {/* ==========================================
            SECTION 3: MISSION & VISION CARDS
        ========================================== */}
        <section className="AboutUs_mission-vision-grid AboutUs_all AboutUs_section">
          {/* Our Mission Card */}
          <div className="AboutUs_mv-card AboutUs_mission-card AboutUs_all AboutUs_div">
            <div className="AboutUs_mv-card-header AboutUs_all AboutUs_div">
              <div className="AboutUs_mv-pill-badge AboutUs_yellow-pill AboutUs_all AboutUs_div">
                <span className="AboutUs_all AboutUs_span">OUR MISSION</span>
              </div>
              <div className="AboutUs_mv-icon-circle AboutUs_yellow-circle AboutUs_all AboutUs_div">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d2e038" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </div>
            </div>

            <h2 className="AboutUs_all AboutUs_h2">Simplify. Connect. Celebrate.</h2>
            <div className="AboutUs_mv-accent-bar AboutUs_yellow-accent-bar AboutUs_all AboutUs_div"></div>

            <p className="AboutUs_all AboutUs_p">
              At EventsFare, our mission is to simplify event planning and
              discovery — making memorable experiences accessible to
              everyone. We empower organizers with intuitive tools and
              connect attendees to a vibrant world of events, fostering
              community and joy through shared moments.
            </p>
          </div>

          {/* Our Vision Card */}
          <div className="AboutUs_mv-card AboutUs_vision-card AboutUs_all AboutUs_div">
            <div className="AboutUs_mv-card-header AboutUs_all AboutUs_div">
              <div className="AboutUs_mv-pill-badge AboutUs_purple-pill AboutUs_all AboutUs_div">
                <span className="AboutUs_all AboutUs_span">OUR VISION</span>
              </div>
              <div className="AboutUs_mv-icon-circle AboutUs_purple-circle AboutUs_all AboutUs_div">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
            </div>

            <h2 className="AboutUs_all AboutUs_h2">A world full of shared moments.</h2>
            <div className="AboutUs_mv-accent-bar AboutUs_purple-accent-bar AboutUs_all AboutUs_div"></div>

            <p className="AboutUs_all AboutUs_p">
              We envision a world where every great event finds its perfect
              audience. EventsFare strives to be the most trusted and loved
              events platform — where discovery is effortless, booking is
              seamless, and every experience creates a lasting memory worth
              cherishing.
            </p>
          </div>
        </section>

      
        <section className="AboutUs_about-quote-banner AboutUs_all AboutUs_section">
          <div className="AboutUs_quote-left-content AboutUs_all AboutUs_div">
            <span className="AboutUs_quote-mark AboutUs_all AboutUs_span">“</span>
            <p className="AboutUs_quote-text AboutUs_all AboutUs_p">
              EventsFare brings <strong className="AboutUs_yellow-bold AboutUs_all AboutUs_strong">organizers</strong> and{" "}
              <strong className="AboutUs_purple-bold AboutUs_all AboutUs_strong">users</strong> together to discover{" "}
              <span className="AboutUs_pink-gradient-text AboutUs_all AboutUs_span">unforgettable moments.</span>
            </p>
          </div>
          <button className="AboutUs_quote-cta-btn AboutUs_all AboutUs_button">
            <span className="AboutUs_all AboutUs_span">Get Started</span>
            <ArrowUpRight />
          </button>
        </section>

    
        <section className="AboutUs_who-we-serve-section AboutUs_all AboutUs_section">
          <div className="AboutUs_serve-header-row AboutUs_all AboutUs_div">
            <div className="AboutUs_all AboutUs_div">
              <span className="AboutUs_section-sublabel AboutUs_all AboutUs_span">ABOUT THE PLATFORM</span>
              <h2 className="AboutUs_section-main-heading AboutUs_all AboutUs_h2">Who we serve</h2>
            </div>
            <p className="AboutUs_serve-header-desc AboutUs_all AboutUs_p">
              EventsFare is designed for both event organizers and event attendees to thrive in
              one seamless ecosystem.
            </p>
          </div>

          <div className="AboutUs_serve-cards-grid AboutUs_all AboutUs_div">
         
            <div className="AboutUs_serve-card AboutUs_all AboutUs_div">
              <div className="AboutUs_serve-icon-box AboutUs_yellow-icon-box AboutUs_all AboutUs_div">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffff4a" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>

              <span className="AboutUs_serve-tag AboutUs_yellow-tag AboutUs_all AboutUs_span">BUILT FOR EVENT CREATORS</span>
              <h3 className="AboutUs_all AboutUs_h3">Organizers</h3>

              <p className="AboutUs_serve-card-desc AboutUs_all AboutUs_p">
                Organizers can create, publish and manage events, track ticket sales and distribution
                through a clear, easy-to-use analytics dashboard.
              </p>

              <div className="AboutUs_serve-features-list AboutUs_all AboutUs_div">
                <div className="AboutUs_feature-chip AboutUs_all AboutUs_div">
                  <span className="AboutUs_all AboutUs_span">⚡ Easy event creation & management</span>
                </div>
                <div className="AboutUs_feature-chip AboutUs_all AboutUs_div">
                  <span className="AboutUs_all AboutUs_span">📈 Powerful promotional tools</span>
                </div>
                <div className="AboutUs_feature-chip AboutUs_all AboutUs_div">
                  <span className="AboutUs_all AboutUs_span">📊 Real-time audience engagement</span>
                </div>
              </div>
            </div>

           
            <div className="AboutUs_serve-card AboutUs_all AboutUs_div">
              <div className="AboutUs_serve-icon-box AboutUs_purple-icon-box AboutUs_all AboutUs_div">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>

              <span className="AboutUs_serve-tag AboutUs_purple-tag AboutUs_all AboutUs_span">BUILT FOR EXPERIENCE SEEKERS</span>
              <h3 className="AboutUs_all AboutUs_h3">Users</h3>

              <p className="AboutUs_serve-card-desc AboutUs_all AboutUs_p">
                Users can discover and book tickets for their favorite events, like live concerts,
                sports, and festivals with ease — all from one place, right at their fingertips.
              </p>

              <div className="AboutUs_serve-features-list AboutUs_all AboutUs_div">
                <div className="AboutUs_feature-chip AboutUs_all AboutUs_div">
                  <span className="AboutUs_all AboutUs_span">🎯 Personalized event recommendations</span>
                </div>
                <div className="AboutUs_feature-chip AboutUs_all AboutUs_div">
                  <span className="AboutUs_all AboutUs_span">⚡ Effortless booking & fast checkout</span>
                </div>
                <div className="AboutUs_feature-chip AboutUs_all AboutUs_div">
                  <span className="AboutUs_all AboutUs_span">🎟️ Instant digital tickets at fingertips</span>
                </div>
              </div>
            </div>

            
            <div className="AboutUs_serve-card AboutUs_all AboutUs_div">
              <div className="AboutUs_serve-icon-box AboutUs_red-icon-box AboutUs_all AboutUs_div">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.72-8.72 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>

              <span className="AboutUs_serve-tag AboutUs_red-tag AboutUs_all AboutUs_span">WHERE IT ALL COMES TOGETHER</span>
              <h3 className="AboutUs_all AboutUs_h3">Together</h3>

              <p className="AboutUs_serve-card-desc AboutUs_all AboutUs_p">
                EventsFare bridges the gap between organizers and attendees to make every event
                experience seamless, exciting and memorable for everyone involved in the community.
              </p>

              <div className="AboutUs_serve-features-list AboutUs_all AboutUs_div">
                <div className="AboutUs_feature-chip AboutUs_all AboutUs_div">
                  <span className="AboutUs_all AboutUs_span">👥 Inclusive, growing community</span>
                </div>
                <div className="AboutUs_feature-chip AboutUs_all AboutUs_div">
                  <span className="AboutUs_all AboutUs_span">💬 Transparent 2-way feedback</span>
                </div>
                <div className="AboutUs_feature-chip AboutUs_all AboutUs_div">
                  <span className="AboutUs_all AboutUs_span">🤝 Win-win for all stakeholders</span>
                </div>
              </div>
            </div>
          </div>
        </section>

       
        <section className="AboutUs_our-values-section AboutUs_all AboutUs_section">
          <div className="values-header AboutUs_all AboutUs_div">
            <span className="AboutUs_section-sublabel AboutUs_all AboutUs_span">WHAT WE STAND FOR</span>
            <h2 className="AboutUs_section-main-heading AboutUs_all AboutUs_h2">Our values</h2>
          </div>

          <div className="AboutUs_values-grid AboutUs_all AboutUs_div">

            <div className="AboutUs_value-card AboutUs_all AboutUs_div">
              <div className="AboutUs_value-icon-circle AboutUs_green-icon AboutUs_all AboutUs_div">⚡</div>
              <div className="AboutUs_value-body AboutUs_all AboutUs_div">
                <h4 className="AboutUs_all AboutUs_h4">Speed</h4>
                <p className="AboutUs_all AboutUs_p">Fast, responsive booking — no friction from click to ticket confirmation.</p>
              </div>
            </div>

           
            <div className="AboutUs_value-card AboutUs_all AboutUs_div">
              <div className="AboutUs_value-icon-circle AboutUs_purple-icon AboutUs_all AboutUs_div">🛡️</div>
              <div className="AboutUs_value-body AboutUs_all AboutUs_div">
                <h4 className="AboutUs_all AboutUs_h4">Trust</h4>
                <p className="AboutUs_all AboutUs_p">Secure payments, verified events, and transparent policy guidelines.</p>
              </div>
            </div>

           
            <div className="AboutUs_value-card AboutUs_all AboutUs_div">
              <div className="AboutUs_value-icon-circle AboutUs_red-icon AboutUs_all AboutUs_div">😊</div>
              <div className="AboutUs_value-body AboutUs_all AboutUs_div">
                <h4 className="AboutUs_all AboutUs_h4">Delight</h4>
                <p className="AboutUs_all AboutUs_p">Thoughtfully designed features that make every interaction enjoyable.</p>
              </div>
            </div>

          
            <div className="AboutUs_value-card AboutUs_all AboutUs_div">
              <div className="AboutUs_value-icon-circle AboutUs_teal-icon AboutUs_all AboutUs_div">🌐</div>
              <div className="AboutUs_value-body AboutUs_all AboutUs_div">
                <h4 className="AboutUs_all AboutUs_h4">Accessibility</h4>
                <p className="AboutUs_all AboutUs_p">Empowering everyone — seamless for all devices, locations, and users.</p>
              </div>
            </div>

           
            <div className="AboutUs_value-card AboutUs_all AboutUs_div">
              <div className="AboutUs_value-icon-circle AboutUs_orange-icon AboutUs_all AboutUs_div">🚀</div>
              <div className="AboutUs_value-body AboutUs_all AboutUs_div">
                <h4 className="AboutUs_all AboutUs_h4">Growth</h4>
                <p className="AboutUs_all AboutUs_p">Empowering event organizers to reach, earn and expand their audience.</p>
              </div>
            </div>

           
            <div className="AboutUs_value-card AboutUs_all AboutUs_div">
              <div className="AboutUs_value-icon-circle AboutUs_blue-icon AboutUs_all AboutUs_div">🌟</div>
              <div className="AboutUs_value-body AboutUs_all AboutUs_div">
                <h4 className="AboutUs_all AboutUs_h4">Excellence</h4>
                <p className="AboutUs_all AboutUs_p">Setting high standards for event discovery, ticketing, and support.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
