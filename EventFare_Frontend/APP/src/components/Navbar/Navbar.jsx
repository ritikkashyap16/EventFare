import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bell, Bookmark, Heart, CircleUserRound, Wallet, LogOut } from "lucide-react";
import logo from "../../assets/logo.svg";
import { getAuthSession, clearAuthSession } from "../../utils/authStorage.js";
import { getList, subscribeLists } from "../../utils/listStorage.js";
import { navLinks } from "./Navbarlinks.js";
import NotificationPanel, { initialNotifications } from "./NotificationPanel.jsx";

const SearchIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const UserIcon = () => (
  <svg
    width="23"
    height="23"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-white hover:text-zinc-200 transition-colors"
  >
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M6.5 18C7.5 15.2 9.5 13.8 12 13.8C14.5 13.8 16.5 15.2 17.5 18"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const Caret = ({ open }) => (
  <svg
    width="10"
    height="6"
    viewBox="0 0 10 6"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    aria-hidden="true"
  >
    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MenuIcon = ({ open }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    {open ? (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ) : (
      <>
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </>
    )}
  </svg>
);

const linkClass =
  "flex items-center gap-1 bg-transparent border-0 p-0 text-[14px] font-normal tracking-normal text-[#e5e5e5] cursor-pointer transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileMenu, setProfileMenu] = useState(null); // null | "menu" | "notifications"
  const [notifications, setNotifications] = useState(initialNotifications);
  const [counts, setCounts] = useState({ wishlist: 0, favourites: 0 });

  const navRef = useRef(null);
  const searchInputRef = useRef(null);

  const session = getAuthSession();
  const isLoggedIn = Boolean(session);
  const userInitial = (session?.name || session?.fullName || "User")
    .trim()
    .charAt(0)
    .toUpperCase();
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const update = () => {
      try {
        setCounts({
          wishlist: getList ? getList("wishlist").length : 0,
          favourites: getList ? getList("favourites").length : 0,
        });
      } catch {
        // Fallback if listStorage not ready
      }
    };
    update();
    return subscribeLists ? subscribeLists(update) : undefined;
  }, []);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setMenuOpen(false);
        setProfileMenu(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMenuOpen(false);
        setSearchOpen(false);
        setProfileMenu(null);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  const closeAll = () => {
    setOpenDropdown(null);
    setMenuOpen(false);
    setProfileMenu(null);
  };

  const scrollToId = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const goTo = (href) => {
    closeAll();
    if (href.startsWith("#")) {
      const id = href.slice(1);
      if (pathname === "/home") {
        scrollToId(id);
      } else {
        navigate("/home");
        window.setTimeout(() => scrollToId(id), 100);
      }
    } else {
      navigate(href);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/home?search=${encodeURIComponent(q)}`);
    setSearchOpen(false);
    setQuery("");
  };

  const handleProfile = () => {
    if (!isLoggedIn) {
      closeAll();
      navigate("/login");
      return;
    }
    setOpenDropdown(null);
    setMenuOpen(false);
    setProfileMenu((prev) => (prev ? null : "menu"));
  };

  const handleLogout = () => {
    clearAuthSession();
    closeAll();
    navigate("/home");
  };

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const handleNotificationClick = (item) => {
    setNotifications((prev) => prev.map((n) => (n.id === item.id ? { ...n, read: true } : n)));
    goTo(item.href);
  };

  const profileItems = [
    { key: "account", label: "My Profile", Icon: CircleUserRound, onClick: () => goTo("/profile") },
    {
      key: "notifications",
      label: "Notifications",
      Icon: Bell,
      dot: true,
      count: unreadCount,
      onClick: () => setProfileMenu("notifications"),
    },
    { key: "favourites", label: "Your Favourites", Icon: Heart, count: counts.favourites, onClick: () => goTo("/favourites") },
    { key: "wishlist", label: "Your Wishlist", Icon: Bookmark, count: counts.wishlist, onClick: () => goTo("/wishlist") },
    {
      key: "wallet",
      label: "EF Wallet",
      Icon: Wallet,
      onClick: () => {
        closeAll();
        navigate("/profile", { state: { activePage: "EFWallet" } });
      },
    },
  ];

  const renderLink = (item, { mobile = false } = {}) => {
    if (!item.children) {
      return (
        <button key={item.label} type="button" onClick={() => goTo(item.href)} className={linkClass}>
          {item.label}
        </button>
      );
    }

    const isOpen = openDropdown === item.label;
    return (
      <div key={item.label} className={mobile ? "flex flex-col gap-3" : "relative"}>
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={isOpen}
          onClick={() => setOpenDropdown(isOpen ? null : item.label)}
          className={linkClass}
        >
          {item.label}
          <Caret open={isOpen} />
        </button>

        {isOpen && (
          <div
            role="menu"
            className={
              mobile
                ? "flex flex-col gap-3 border-l border-white/20 pl-4"
                : "absolute right-0 top-full mt-4 w-44 rounded-xl border border-white/10 bg-neutral-900/95 py-2 shadow-xl backdrop-blur z-50"
            }
          >
            {item.children.map((child) => (
              <button
                key={child.label}
                role="menuitem"
                type="button"
                onClick={() => goTo(child.href)}
                className={
                  mobile
                    ? linkClass
                    : "block w-full bg-transparent px-4 py-2 text-left text-sm text-white transition-colors hover:bg-white/10 cursor-pointer border-0"
                }
              >
                {child.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <nav ref={navRef} className="absolute left-0 top-5 z-50 w-full">
      <div className="mx-auto flex w-[95vw] max-w-[1280px] items-center justify-between">
        {/* Left Side: Logo & Search */}
        <div className="flex items-center gap-6 sm:gap-10 lg:gap-14">
          {/* Logo */}
          <button
            type="button"
            onClick={() => goTo("#home")}
            aria-label="Go to home"
            className="shrink-0 border-0 bg-transparent p-0 cursor-pointer"
          >
            <img src={logo} alt="Events Fare" className="h-7 sm:h-8 w-auto" />
          </button>

          {/* Search Button + Expandable Input */}
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-0 bg-[#d9d9d9] text-black cursor-pointer transition-colors hover:bg-white shadow-sm"
            >
              <SearchIcon />
            </button>

            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events, movies, artists..."
              tabIndex={searchOpen ? 0 : -1}
              aria-hidden={!searchOpen}
              className={`h-9 rounded-full bg-neutral-900/90 border border-white/20 text-xs sm:text-sm text-white placeholder:text-neutral-400 outline-none transition-all duration-300 focus:ring-1 focus:ring-white/70 ${
                searchOpen ? "w-44 px-3.5 opacity-100 sm:w-64" : "pointer-events-none w-0 px-0 opacity-0"
              }`}
            />
          </form>
        </div>

        {/* Right Side: Desktop Links + Sign in + User Avatar */}
        <div className="hidden items-center gap-6 sm:gap-8 md:flex">
          {navLinks.map((item) => renderLink(item))}

          {/* Sign In Link - hidden when signed in */}
          {!isLoggedIn && (
            <button
              type="button"
              onClick={() => goTo("/login")}
              className={linkClass}
            >
              Sign in
            </button>
          )}

          {/* Profile Avatar & Dropdown */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={handleProfile}
              aria-label={isLoggedIn ? "Open profile menu" : "Sign in"}
              aria-expanded={Boolean(profileMenu)}
              className="flex items-center justify-center rounded-full border-0 bg-transparent p-0 text-white cursor-pointer transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isLoggedIn ? (
                session?.avatar || session?.profileImage || session?.photoURL ? (
                  <img
                    src={session.avatar || session.profileImage || session.photoURL}
                    alt={session.name || "Profile"}
                    className="h-8 w-8 rounded-full object-cover border border-white/20"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#deb03b] text-black font-bold text-sm shadow-sm select-none uppercase">
                    {userInitial}
                  </div>
                )
              ) : (
                <UserIcon />
              )}
            </button>

          {profileMenu === "menu" && (
            <div
              role="menu"
              className="absolute right-0 top-full mt-3 w-[220px] overflow-hidden rounded-[14px] bg-[#121218] border border-[#2B2B36] text-white shadow-2xl py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
            >
              {session && (
                <div className="px-4 py-2.5 border-b border-[#231b26]">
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
                {profileItems.map(({ key, label, Icon, dot, count, onClick }) => (
                  <button
                    key={key}
                    role="menuitem"
                    type="button"
                    onClick={onClick}
                    className="flex h-[40px] w-full cursor-pointer items-center gap-3 border-0 bg-transparent px-4 text-left text-[14px] text-zinc-300 hover:text-white transition-colors hover:bg-white/10"
                  >
                    <span className="relative flex">
                      <Icon size={18} strokeWidth={1.8} />
                      {dot && (
                        <span
                          className={`absolute -right-0.5 -top-0.5 h-[7px] w-[7px] rounded-full ${
                            count > 0 ? "bg-[#E5322D]" : "bg-white"
                          }`}
                        />
                      )}
                    </span>
                    <span className="flex-1">{label}</span>
                    {count > 0 && <span className="text-[12px] font-bold text-amber-400">{count}</span>}
                  </button>
                ))}
              </div>

              <div className="border-t border-[#231b26] pt-1">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex h-[40px] w-full cursor-pointer items-center gap-3 border-0 bg-transparent px-4 text-left text-[14px] text-red-400 hover:text-red-300 hover:bg-white/10 transition-colors"
                >
                  <LogOut size={18} strokeWidth={1.8} />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          )}

          {profileMenu === "notifications" && (
            <NotificationPanel
              notifications={notifications}
              onMarkAllRead={markAllRead}
              onItemClick={handleNotificationClick}
            />
          )}
        </div>
      </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="ml-3 shrink-0 border-0 bg-transparent p-0 text-white cursor-pointer md:hidden"
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="mx-auto mt-3 flex w-[95vw] flex-col gap-5 rounded-2xl border border-white/10 bg-black/95 p-6 backdrop-blur md:hidden">
          {navLinks.map((item) => renderLink(item, { mobile: true }))}
          {!isLoggedIn && (
            <button
              type="button"
              onClick={() => goTo("/login")}
              className={linkClass}
            >
              Sign in
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
