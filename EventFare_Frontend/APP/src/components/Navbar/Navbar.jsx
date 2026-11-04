import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Heart, Bookmark, Wallet, LogOut, LogIn } from "lucide-react";
import logo from "../../assets/logo.svg";
import { getAuthSession, clearAuthSession } from "../../utils/authStorage.js";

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
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);
  const locationRef = useRef(null);
  const session = getAuthSession();

  const navItems = [
    { name: "Home", id: "home", path: "/home", arrow: false },
    { name: "Categories", id: "categories", arrow: true },
    { name: "Events", id: "events", arrow: true },
    { name: "Sports", id: "sports", arrow: true },
    { name: "About Us", path: "/about", arrow: false },
  ];

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (locationRef.current && !locationRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavClick = (item) => {
    if (item.path) {
      navigate(item.path);
      return;
    }
    navigate("/home");
    window.setTimeout(() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" }), 0);
  };

  const handleLogout = () => {
    clearAuthSession();
    setProfileOpen(false);
    navigate("/home");
  };

  return (
    <nav className="absolute top-5 left-0 w-full z-50">
      <div className="mx-auto w-[95vw] h-full min-h-[5vh] flex items-center justify-between">
        {/* Logo */}
        <img
          src={logo}
          alt="Logo"
          className="h-6 w-auto cursor-pointer"
          onClick={() => navigate("/home")}
        />

        <div className="flex items-center gap-7">
          {/* Navigation */}
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item)}
              className="text-white bg-transparent border-0 flex items-center gap-1 ml-3 hover:text-gray-400 transition cursor-pointer"
            >
              {item.name}

              {item.arrow && (
                <span className="text-lg leading-none -mt-1">⌵</span>
              )}
            </button>
          ))}

          {/* Location */}
          <div className="relative" ref={locationRef}>
            <button
              onClick={() => setOpen(!open)}
              className="text-white bg-transparent border-0 flex items-center hover:text-gray-400 cursor-pointer transition gap-1"
            >
              Location
              <span className="text-lg leading-none -mt-1">⌵</span>
            </button>

            {open && (
              <div className="absolute top-full mt-2 w-40 rounded-md bg-white shadow-lg py-2 z-50">
                <button
                  className="block w-full px-4 py-2 text-left text-zinc-800 hover:bg-gray-100 transition cursor-pointer"
                  onClick={() => setOpen(false)}
                >
                  Hyderabad
                </button>

                <button
                  className="block w-full px-4 py-2 text-left text-zinc-800 hover:bg-gray-100 transition cursor-pointer"
                  onClick={() => setOpen(false)}
                >
                  Bangalore
                </button>
              </div>
            )}
          </div>

          {/* Profile Dropdown Container */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen(!profileOpen)}
              aria-label="Open profile options"
              className="bg-red-800 hover:bg-red-700 transition border-0 p-2 rounded-full cursor-pointer flex items-center justify-center shadow-md"
            >
              <ProfileIcon />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-3 w-56 bg-[#141117] border border-[#2c2230] rounded-xl shadow-2xl py-2 z-50 text-white animate-in fade-in slide-in-from-top-2 duration-150">
                {session && (
                  <div className="px-4 py-2 border-b border-[#231b26]">
                    <div className="font-semibold text-sm text-white truncate">
                      {session.name || session.fullName || "User Account"}
                    </div>
                    {session.email && (
                      <div className="text-xs text-zinc-400 truncate mt-0.5">
                        {session.email}
                      </div>
                    )}
                  </div>
                )}

                <div className="py-1">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate(session ? "/profile" : "/login");
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-zinc-300 hover:text-white hover:bg-[#231926] flex items-center gap-3 transition cursor-pointer"
                  >
                    <User size={15} />
                    <span>My Profile</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/favourites");
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-zinc-300 hover:text-white hover:bg-[#231926] flex items-center gap-3 transition cursor-pointer"
                  >
                    <Heart size={15} />
                    <span>Your Favourites</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/wishlist");
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-zinc-300 hover:text-white hover:bg-[#231926] flex items-center gap-3 transition cursor-pointer"
                  >
                    <Bookmark size={15} />
                    <span>Your Wishlist</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate(session ? "/profile" : "/login", { state: { activePage: "EFWallet" } });
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-zinc-300 hover:text-white hover:bg-[#231926] flex items-center gap-3 transition cursor-pointer"
                  >
                    <Wallet size={15} />
                    <span>EF Wallet</span>
                  </button>
                </div>

                <div className="border-t border-[#231b26] pt-1">
                  {session ? (
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left text-sm text-red-400 hover:text-red-300 hover:bg-[#2e141a] flex items-center gap-3 transition cursor-pointer"
                    >
                      <LogOut size={15} />
                      <span>Log Out</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/login");
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-emerald-400 hover:text-emerald-300 hover:bg-[#12281e] flex items-center gap-3 transition cursor-pointer"
                    >
                      <LogIn size={15} />
                      <span>Sign In</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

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
