import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { footerLinks } from "./FooterLink.js";

function FooterColumn({ title, links }) {
  const getHref = (link) => {
    if (link === "About Us") return "/about";
    if (link === "Terms of Service" || link === "Terms & Conditions") return "/terms";
    if (link === "In Theaters" || link === "In Theatres") return "/in-theatres";
    return "#";
  };

  return (
    <div className="flex min-w-[120px]  flex-col gap-10">
      <h4 className="font-manrope text-base font-medium text-neutral-50">
        {title}
      </h4>

      <div className="flex flex-col gap-4">
        {links.map((link) => {
          const to = getHref(link);
          return to !== "#" ? (
            <Link
              key={link}
              to={to}
              className="font-manrope text-sm text-neutral-300 transition visited:text-neutral-300 hover:text-white"
            >
              {link}
            </Link>
          ) : (
            <a
              key={link}
              href="#"
              className="font-manrope text-sm text-neutral-300 transition visited:text-neutral-300 hover:text-white"
            >
              {link}
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#000109] h-[100vh] w-[100vw]">
      <img
        src="/images/footer-theater.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#000109] via-[#000109]/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full flex-col gap-15 px-6 py-10 md:flex-row md:items-start md:justify-between md:gap-[254px] md:px-[162px] md:pt-[160px] md:pb-[450px]">
        {/* Left */}
        <div className="flex max-w-[466px] flex-col gap-5">
          <img
            src="/images/logo.svg"
            alt="EventsFare"
            className="mr-auto ml-0 h-7 w-auto brightness-0 invert"
          />

          <p className="font-manrope text-sm leading-[1.4] text-neutral-300">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-8 text-neutral-300">
              <a href="#" aria-label="Instagram" className="hover:text-white">
                <FaInstagram className="size-5" />
              </a>

              <a href="#" aria-label="X" className="hover:text-white">
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 fill-current"
                  aria-hidden
                >
                  <path d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.59l-5.16-6.74L5.2 22H1.94l8.03-9.17L1.5 2h6.75l4.66 6.18L18.244 2Zm-1.16 18h1.82L7.02 3.94H5.07L17.084 20Z" />
                </svg>
              </a>

              <a href="#" aria-label="LinkedIn" className="hover:text-white">
                <FaLinkedinIn className="size-5" />
              </a>
            </div>

            <div className="flex flex-wrap gap-10 font-manrope text-xs leading-[1.4] text-neutral-300">
              <span>
                Copyright © 2026 Smallfare
                <br />
                All rights reserved.
              </span>

              <span>
                Privacy Policy &nbsp;&nbsp;&nbsp; Terms of Service
              </span>
            </div>
          </div>
        </div>

        {/* Right */}
<div className="flex flex-nowrap justify-between gap-16">          <FooterColumn
            title="Find a Movie"
            links={footerLinks.findMovie}
          />

          <FooterColumn
            title="Company"
            links={footerLinks.company}
          />

          <FooterColumn
            title="Help"
            links={footerLinks.help}
          />
        </div>
      </div>
    </footer>
  );
}