import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { footerLinks } from "./FooterLink.js";
import FooterBackground from "../../assets/FooterBackground.png";

// Replace the "#" placeholders with your real profile URLs
const socialLinks = [
  { label: "Instagram", href: "#", Icon: () => <FaInstagram className="size-7" /> },
  {
    label: "X",
    href: "#",
    Icon: () => (
      <svg viewBox="0 0 24 24" className="size-7 fill-current" aria-hidden="true">
        <path d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.59l-5.16-6.74L5.2 22H1.94l8.03-9.17L1.5 2h6.75l4.66 6.18L18.244 2Zm-1.16 18h1.82L7.02 3.94H5.07L17.084 20Z" />
      </svg>
    ),
  },
  { label: "LinkedIn", href: "#", Icon: () => <FaLinkedinIn className="size-7" /> },
];

const linkClass =
  "font-manrope text-neutral-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

// Accepts both "Label" strings and { label, to } objects, routing key pages
const normalize = (link) => {
  const label = typeof link === "string" ? link : link?.label || "";
  const lower = label.toLowerCase().trim();
  if (lower.includes("in theater") || lower.includes("in theatre") || lower === "find a movie" || lower === "top movies" || lower === "coming soon") {
    return { label, to: "/in-theatres" };
  }
  if (lower === "about us") return { label: "About Us", to: "/about" };
  if (lower === "terms of service" || lower === "terms & conditions") return { label: "Terms of Service", to: "/terms" };
  if (lower === "contact us") return { label: "Contact Us", to: "/contact" };
  if (typeof link === "object" && link?.to && link.to !== "#") return link;
  return { label, to: "#" };
};

const FooterLinkItem = ({ link }) => {
  const { label, to } = normalize(link);
  const isPlaceholder = !to || to === "#";

  return isPlaceholder ? (
    <a href="#" onClick={(e) => e.preventDefault()} className={`${linkClass} text-sm`}>
      {label}
    </a>
  ) : (
    <Link to={to} className={`${linkClass} text-sm`}>
      {label}
    </Link>
  );
};

function FooterColumn({ title, links }) {
  return (
    <div className="flex min-w-[120px] flex-col gap-10">
      <h4 className="font-manrope text-base font-medium text-neutral-50">{title}</h4>

      <ul className="flex flex-col gap-4">
        {links.map((link) => {
          const { label } = normalize(link);
          return (
            <li key={label}>
              <FooterLinkItem link={link} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#000109]">
      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[960px] flex-col gap-12 px-6 pb-16 pt-24 md:flex-row md:items-start md:justify-between md:gap-24 md:pt-[clamp(5rem,12vh,10rem)]">
        {/* Left */}
        <div className="flex max-w-[466px] flex-col gap-5">
          <img
            src="/images/logo.svg"
            alt="EventsFare"
            className="mr-auto ml-0 h-7 w-auto brightness-0 invert"
          />

          <p className="font-manrope text-sm leading-[1.4] text-neutral-300 md:text-base">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
            has been the industry's standard dummy text ever since the 1500s, when an
          </p>

          <div className="flex flex-col gap-5">
            <ul className="flex items-center gap-8 text-neutral-300">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href === "#" ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={label}
                    className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-start gap-x-10 gap-y-3 font-manrope text-xs leading-[1.4] text-neutral-300">
              <span>
                Copyright © 2026 Smallfare
                <br />
                All rights reserved.
              </span>

              <div className="flex gap-5">
                <Link to="/privacy" className={linkClass}>
                  Privacy Policy
                </Link>
                <Link to="/terms" className={linkClass}>
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3 md:gap-x-16">
          <FooterColumn title="Find a Movie" links={footerLinks.findMovie} />
          <FooterColumn title="Company" links={footerLinks.company} />
          <FooterColumn title="Help" links={footerLinks.help} />
        </div>
      </div>

      {/* Theatre seats: fills the remaining height */}
      <div className="relative min-h-[260px] flex-1">
        <img
          src={FooterBackground}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
        <div className="absolute inset-0 h-full w-full object-cover object-bottom brightness-125" />
      </div>
    </footer>
  );
}
