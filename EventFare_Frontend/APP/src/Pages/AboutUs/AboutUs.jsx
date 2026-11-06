import "./AboutUs.css";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Globe,
  Heart,
  Infinity as InfinityIcon,
  Play,
  Shield,
  Star,
  Ticket,
  Wrench,
  Zap,
} from "lucide-react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import heroImg from "../../assets/about_Img.png";

import organizersImg from "../../assets/about_organizers.png";
import usersImg from "../../assets/about_users.png";
import togetherImg from "../../assets/about_together.png";

/* Content */
const STATS = [
  { value: "2M+", label: "Tickets Sold" },
  { value: "50K+", label: "Events Hosted" },
  { value: "500+", label: "Cities Covered" },
  { value: "98%", label: "Satisfaction Rate" },
];

const MISSION_VISION = [
  {
    title: "Our Mission",
    sub: "Simplify. Connect. Celebrate.",
    text: "At EventsFare, our mission is to simplify event planning and discovery, making memorable experiences accessible to everyone. We empower organizers with intuitive tools and connect attendees to a vibrant world of events, fostering community and joy through shared moments.",
  },
  {
    title: "Our Vision",
    sub: "A world full of shared moments.",
    text: "We envision a world where every great event finds its perfect audience. EventsFare strives to be the most trusted and loved events platform, where discovery is effortless, booking is seamless, and every experience creates a lasting memory worth cherishing.",
  },
];

const SERVE_CARDS = [
  {
    tag: "Built to empower creators",
    title: "Organizers",
    image: organizersImg, // organizersImg
    alt: "Event organizer holding an event planning book",
    features: [
      { Icon: Ticket, text: "Easy event creation & management" },
      { Icon: Wrench, text: "Powerful promotional tools" },
      { Icon: Shield, text: "Trusted audience engagement" },
    ],
  },
  {
    tag: "Built for experience seekers",
    title: "Users",
    image: usersImg, // usersImg
    alt: "Guest enjoying a live event",
    features: [
      { Icon: Star, text: "Personalized recommendations" },
      { Icon: Zap, text: "Seamless booking & payment" },
      { Icon: Ticket, text: "Tickets always at your fingertip" },
    ],
  },
  {
    tag: "Where it all comes together",
    title: "Together",
    image: togetherImg, // togetherImg
    alt: "Friends making a heart shape at sunset",
    features: [
      { Icon: Globe, text: "A trusted, growing community" },
      { Icon: Heart, text: "Engagement & honest feedback" },
      { Icon: InfinityIcon, text: "Memories that last forever" },
    ],
  },
];

const VALUES = [
  { title: "Speed", text: "Lightning-fast booking. From discovery to confirmation in seconds." },
  { title: "Trust", text: "Secure payments, verified events, and transparent policies every step." },
  { title: "Delight", text: "Beautiful, intuitive experiences that make you look forward to every event." },
  { title: "Accessibility", text: "Great events for everyone across cities, budgets, and interests." },
  { title: "Growth", text: "Empowering organizers to grow their reach and revenue effortlessly." },
  { title: "Excellence", text: "Setting the standard for event discovery, booking, and experience." },
];

export default function AboutUs() {
  return (
    <div className="AboutUs_page">
      <div className="AboutUs_topbar" aria-hidden="true" />
      <Navbar />
      <header className="AboutUs_hero" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="AboutUs_hero-content">
          <h1 className="AboutUs_hero-title">
            We make every
            <br />
            <span className="AboutUs_hero-title-accent">moment count.</span>
          </h1>

          <p className="AboutUs_hero-text">
            EventsFare is a gateway to unforgettable experiences. Connecting passionate organizers
            with people who live for great events.
          </p>

          <div className="AboutUs_hero-actions">
            <Link to="/events" className="AboutUs_btn-gold">
              <Play size={16} strokeWidth={2} aria-hidden="true" />
              Explore Events
            </Link>
            <Link to="/organizers" className="AboutUs_btn-outline">
              For Organizers
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main className="AboutUs_main">
        <ul className="AboutUs_stats AboutUs_wide">
          {STATS.map(({ value, label }) => (
            <li key={label} className="AboutUs_stat-card">
              <p className="AboutUs_stat-value">{value}</p>
              <p className="AboutUs_stat-label">{label}</p>
            </li>
          ))}
        </ul>

        <section className="AboutUs_container" aria-label="Mission and vision">
          <div className="AboutUs_mv-grid">
            {MISSION_VISION.map(({ title, sub, text }) => (
              <article key={title} className="AboutUs_mv-card">
                <h2 className="AboutUs_mv-title">{title}</h2>
                <h3 className="AboutUs_mv-sub">{sub}</h3>
                <p className="AboutUs_mv-text">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="AboutUs_wide">
          <div className="AboutUs_quote">
            <p className="AboutUs_quote-text">
              EventsFare brings <span className="AboutUs_quote-accent">organizers</span> and{" "}
              <span className="AboutUs_quote-accent">users</span> together to discover{" "}
              <span className="AboutUs_quote-accent">unforgettable moments</span>.
            </p>
            <Link to="/login" className="AboutUs_btn-gold">
              Get Started
              <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="AboutUs_container AboutUs_serve" aria-labelledby="about-serve">
          <h2 id="about-serve" className="AboutUs_section-title">
            Who We Serve
          </h2>

          <ul className="AboutUs_serve-grid">
            {SERVE_CARDS.map(({ tag, title, image, alt, features }) => (
              <li key={title} className="AboutUs_serve-card">
                <span className="AboutUs_serve-tag">{tag}</span>
                <h3 className="AboutUs_serve-title">{title}</h3>

                {image ? (
                  <img src={image} alt={alt} loading="lazy" className="AboutUs_serve-photo" />
                ) : (
                  <div className="AboutUs_serve-photo" role="img" aria-label={alt} />
                )}

                <ul className="AboutUs_serve-features">
                  {features.map(({ Icon, text }) => (
                    <li key={text} className="AboutUs_serve-feature">
                      <Icon
                        className="AboutUs_serve-feature-icon"
                        size={22}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      {text}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="AboutUs_container AboutUs_values" aria-labelledby="about-values">
          <h2 id="about-values" className="AboutUs_section-title">
            Our Values
          </h2>

          <ul className="AboutUs_values-grid">
            {VALUES.map(({ title, text }) => (
              <li key={title}>
                <article className="AboutUs_value-card">
                  <h3 className="AboutUs_value-title">{title}</h3>
                  <p className="AboutUs_value-text">{text}</p>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}