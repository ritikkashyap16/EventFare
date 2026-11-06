import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bell, Bookmark, Heart, CircleUserRound } from "lucide-react";
import logo from "../../assets/logo.svg";
import { getAuthSession } from "../../utils/authStorage.js";
import { getList, subscribeLists } from "../../utils/listStorage.js";
import { navLinks } from "./Navbarlinks.js";
import NotificationPanel, { initialNotifications } from "./NotificationPanel.jsx";

const SearchIcon = () => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const UserIcon = () => (
  <svg width={36} height={36} viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
    <circle cx="18" cy="18" r="15.5" />
    <circle cx="18" cy="14" r="5" />
    <path d="M7.5 28.5c1.8-4.6 5.9-7 10.5-7s8.7 2.4 10.5 7" strokeLinecap="round" />
  </svg>
);

const Caret = ({ open }) => (
  <svg
    width={10}
    height={10}
    viewBox="0 0 10 10"
    fill="currentColor"
    aria-hidden="true"
    className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
  >
    <path d="M1 3h8L5 8z" />
  </svg>
);

const MenuIcon = ({ open }) => (
  <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    {open ? (
      <path d="M6 6l12 12M18 6L6 18" />
    ) : (
      <path d="M4 7h16M4 12h16M4 17h16" />
    )}
  </svg>
);

const linkClass =
  "flex items-center gap-1.5 bg-transparent border-0 p-0 text-[15px] tracking-wide text-white cursor-pointer transition-colors hover:text-gray-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null); // label of open dropdown
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu
  const [profileMenu, setProfileMenu] = useState(null); // null | "menu" | "notifications"
  const [notifications, setNotifications] = useState(initialNotifications);
  const [counts, setCounts] = useState({ wishlist: 0, favourites: 0 });

  const navRef = useRef(null);
  const searchInputRef = useRef(null);

  const isLoggedIn = Boolean(getAuthSession());
  const unreadCount = notifications.filter((n) => !n.read).length;

  
  useEffect(() => {
    const update = () =>
      setCounts({ wishlist: getList("wishlist").length, favourites: getList("favourites").length });
    update();
    return subscribeLists(update);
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
    navigate(`/events?search=${encodeURIComponent(q)}`); // change to your search route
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

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const handleNotificationClick = (item) => {
    setNotifications((prev) => prev.map((n) => (n.id === item.id ? { ...n, read: true } : n)));
    goTo(item.href);
  };

  const profileItems = [
    { key: "account", label: "My Account", Icon: CircleUserRound, onClick: () => goTo("/profile") },
    {
      key: "notifications",
      label: "Notifications",
      Icon: Bell,
      dot: true,
      count: unreadCount,
      onClick: () => setProfileMenu("notifications"),
    },
    { key: "wishlist", label: "Wishlist", Icon: Bookmark, count: counts.wishlist, onClick: () => goTo("/wishlist") },
    { key: "favourites", label: "Favourites", Icon: Heart, count: counts.favourites, onClick: () => goTo("/favourites") },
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
                : "absolute right-0 top-full mt-4 w-44 rounded-xl border border-white/10 bg-neutral-900/95 py-2 shadow-xl backdrop-blur"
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
      <div className="mx-auto flex w-[95vw] items-center">
       
        <button
          type="button"
          onClick={() => goTo("#home")}
          aria-label="Go to home"
          className="shrink-0 border-0 bg-transparent p-0 cursor-pointer"
        >
          <img src={logo} alt="Events Fare" className="h-8 w-auto" />
        </button>

        <form
          onSubmit={handleSearchSubmit}
          role="search"
          className="ml-6 flex flex-1 items-center gap-2 lg:ml-[10vw]"
        >
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-0 bg-neutral-200 text-neutral-900 cursor-pointer transition-colors hover:bg-white"
          >
            <SearchIcon />
          </button>

          <input
            ref={searchInputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, artists..."
            tabIndex={searchOpen ? 0 : -1}
            aria-hidden={!searchOpen}
            className={`h-11 rounded-full bg-neutral-800 text-sm text-white placeholder:text-neutral-400 outline-none transition-all duration-300 focus:ring-2 focus:ring-white/70 ${
              searchOpen ? "w-40 px-4 opacity-100 sm:w-64" : "pointer-events-none w-0 px-0 opacity-0"
            }`}
          />
        </form>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => renderLink(item))}

          {!isLoggedIn && (
            <button type="button" onClick={() => goTo("/login")} className={linkClass}>
              Sign in
            </button>
          )}
        </div>

        <div className="relative ml-5 shrink-0">
          <button
            type="button"
            onClick={handleProfile}
            aria-label={isLoggedIn ? "Open profile menu" : "Sign in"}
            aria-expanded={Boolean(profileMenu)}
            className="block rounded-full border-0 bg-transparent p-0 text-white cursor-pointer transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <UserIcon />
          </button>

          {profileMenu === "menu" && (
            <div
              role="menu"
              className="absolute right-0 top-full mt-3 w-[190px] overflow-hidden rounded-[10px] bg-[#121218] text-white shadow-2xl"
            >
              {profileItems.map(({ key, label, Icon, dot, count, onClick }, index) => (
                <button
                  key={key}
                  role="menuitem"
                  type="button"
                  onClick={onClick}
                  className={`flex h-[42px] w-full cursor-pointer items-center gap-3 border-0 bg-transparent px-3 text-left text-[15px] text-white transition-colors hover:bg-white/10 ${
                    index > 0 ? "border-t border-[#2B2B36]" : ""
                  }`}
                  style={index > 0 ? { borderTop: "1px solid #2B2B36" } : undefined}
                >
                  <span className="relative flex">
                    <Icon size={20} strokeWidth={1.8} />
                    {dot && (
                      <span
                        className={`absolute -right-0.5 -top-0.5 h-[7px] w-[7px] rounded-full ${
                          count > 0 ? "bg-[#E5322D]" : "bg-white"
                        }`}
                      />
                    )}
                  </span>
                  <span className="flex-1">{label}</span>
                  {count > 0 && <span className="text-[12px] font-bold">{count}</span>}
                </button>
              ))}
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

      {menuOpen && (
        <div className="mx-auto mt-3 flex w-[95vw] flex-col gap-5 rounded-2xl border border-white/10 bg-black/90 p-6 backdrop-blur md:hidden">
          {navLinks.map((item) => renderLink(item, { mobile: true }))}
          {!isLoggedIn && (
            <button type="button" onClick={() => goTo("/login")} className={linkClass}>
              Sign in
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;