import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg";
import { getAuthSession } from "../../utils/authStorage.js";

const SearchIcon = () => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const ProfileIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.99756 1.66797C8.78162 1.66773 9.54512 1.91883 10.176 2.38442C10.8068 2.85 11.2719 3.50555 11.5028 4.25485C11.7336 5.00415 11.7183 5.80773 11.4589 6.54765C11.1995 7.28756 10.7098 7.92485 10.0616 8.36597C11.1867 8.77863 12.1625 9.51859 12.8635 10.4906C13.5645 11.4626 13.9585 12.6221 13.9949 13.82C13.9983 13.8865 13.9884 13.953 13.9657 14.0156C13.9431 14.0782 13.9082 14.1356 13.863 14.1846C13.8179 14.2335 13.7634 14.2729 13.7028 14.3005C13.6422 14.3281 13.5768 14.3433 13.5102 14.3453C13.4437 14.3472 13.3774 14.3359 13.3153 14.3119C13.2532 14.2879 13.1965 14.2517 13.1486 14.2055C13.1006 14.1593 13.0624 14.104 13.0361 14.0428C13.0099 13.9817 12.9961 13.9159 12.9956 13.8493C12.9559 12.5503 12.4119 11.3177 11.479 10.4129C10.5461 9.50807 9.29753 9.00204 7.99789 9.00204C6.69826 9.00204 5.44969 9.50807 4.51678 10.4129C3.58387 11.3177 3.03993 12.5503 3.00023 13.8493C2.99625 13.9819 2.93975 14.1075 2.84317 14.1985C2.74659 14.2894 2.61783 14.3383 2.48523 14.3343C2.35262 14.3303 2.22702 14.2738 2.13607 14.1772C2.04511 14.0807 1.99625 13.9519 2.00023 13.8193C2.03672 12.6216 2.43082 11.4622 3.1318 10.4903C3.83278 9.51844 4.80856 8.77859 5.93356 8.36597C5.28535 7.92485 4.79561 7.28756 4.53623 6.54765C4.27684 5.80773 4.26147 5.00415 4.49237 4.25485C4.72326 3.50555 5.18827 2.85 5.81913 2.38442C6.45 1.91883 7.21349 1.66773 7.99756 1.66797Z"
      fill="white"
    />
  </svg>
);

const Navbar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { name: "Home", id: "home", arrow: false },
    { name: "Categories", id: "categories", arrow: true },
    { name: "Events", id: "events", arrow: true },
    { name: "Sports", id: "sports", arrow: true },
  ];

  const navigateToSection = (id) => {
    navigate("/home");
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 0);
  };

  return (
    <nav className="absolute top-5 left-0 w-full z-50 ">
      <div className="mx-auto w-[95vw] h-full min-h-[5vh] flex items-center justify-between">
        {/* Logo */}
        <img src={logo} alt="Logo" className="h-6 w-auto" />

        <div className="flex items-center gap-7">
          {/* Navigation */}
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateToSection(item.id)}
              className="text-white bg-transparent border-0 flex items-center gap-1 ml-3 hover:text-gray-500 transition cursor-pointer"
            >
              {item.name}

              {item.arrow && (
                <span className="text-lg leading-none -mt-1">⌵</span>
              )}
            </button>
          ))}

          {/* Location */}
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="text-white bg-transparent border-0 flex items-center hover:text-gray-500 cursor-pointer transition gap-1"
            >
              Location
              <span className="text-lg leading-none -mt-1">⌵</span>
            </button>

            {open && (
              <div className="absolute top-full mt-2 w-40 rounded-md bg-white shadow-lg py-2">
                <button
                  className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                  Hyderabad
                </button>

                <button
                  className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                  Bangalore
                </button>
              </div>
            )}
          </div>

          {/* Profile */}
          <button type="button" onClick={() => navigate(getAuthSession() ? "/profile" : "/login")} aria-label="Open profile" className="bg-red-800 border-0 p-1.5 rounded-full cursor-pointer">
            <ProfileIcon />
          </button>

          {/* Search */}
          <div className="flex items-center gap-2">
            {searchOpen && (
              <input
                autoFocus
                placeholder="Search..."
                className="w-48 px-3 py-1.5 rounded-3xl bg-gray-800 text-white outline-none"
              />
            )}

            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-white bg-transparent border-0 cursor-pointer"
            >
              <SearchIcon />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;