
import { NavLink } from "react-router-dom";
import {
  Search,
  Moon,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useDispatch, useSelector } from "react-redux";
import ProfileSettings from "../pages/ProfileSettings";
function Navbar() {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.userData);
  const [data,setData] = useState(userData);
  console.log(data)
  const [openSearch, setOpenSearch] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [openMenu, setOpenMenu] = useState(false);

  const navLinks = [
    { to: "/", label: "Home", end: true },
    { to: "/shop", label: "Shop" },
    { to: "/orders", label: "My Orders" },
    { to: "/wishlist", label: "Wishlist" },
  ];

  const linkStyle = ({ isActive }) =>
    `whitespace-nowrap px-5 py-2 rounded-full text-[14px] font-bold transition-all duration-200 ${
      isActive
        ? "bg-blue-600 text-white shadow-md"
        : "text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400"
    }`;

  return (
    <header className="w-full fixed top-0  z-50 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 sm:px-6 lg:px-10 xl:px-16 py-3 flex items-center justify-between gap-4">

      {/* Logo */}
      <NavLink to="/" className="flex items-center shrink-0">
        <img
          src="/logo.jpeg"
          alt="KODA STORE"
          className="h-10 sm:h-12 object-contain"
        />
      </NavLink>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center gap-1 bg-gray-50 dark:bg-gray-800 rounded-full p-1.5 border border-gray-200 dark:border-gray-700 shadow-sm">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={linkStyle}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* Mobile Navigation */}
      {openMenu && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-xl p-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `px-4 py-3 rounded-xl font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`
              }
              onClick={() => setOpenMenu(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">

        {/* Search */}
        <div className="relative flex items-center">
          {openSearch && (
            <input
              type="text"
              placeholder="Search..."
              autoFocus
              className="absolute right-12 top-1/2 -translate-y-1/2 w-36 sm:w-48 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 rounded-full px-4 py-2 outline-none shadow-md focus:border-blue-500"
            />
          )}

          <button
            type="button"
            aria-label="Search"
            className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-sm hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 transition"
            onClick={() => setOpenSearch(!openSearch)}
          >
            {openSearch ? <X size={18} /> : <Search size={18} />}
          </button>
        </div>

        {/* Theme */}
        <button
          type="button"
          aria-label="Toggle theme"
          className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-sm hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 transition"
          onClick={toggleTheme}
        >
          <Moon size={18} />
        </button>

        {/* Wishlist */}
        <NavLink
          to="/Wishlist"
          aria-label="Wishlist"
          className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-sm hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 transition"
        >
          <Heart size={18} />
        </NavLink>

        {/* Cart */}
        <NavLink
          to="/Cart"
          aria-label="Cart"
          className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-sm hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 transition"
        >
          <ShoppingCart size={18} />
        </NavLink>

        {/* Customer */}
        <div
          className="  rounded-full border border-gray-200 dark:border-gray-700 px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 shadow-sm hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600 transition"
        >
          {localStorage.getItem("token")?
            <NavLink to={"/profile"} className="flex items-center">
              <User size={18} />
              <span className="hidden md:block">{userData.username}</span>
            </NavLink>
            :
            <NavLink to={"/login"}>
              Login
            </NavLink>}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle menu"
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-700 transition"
          onClick={() => setOpenMenu(!openMenu)}
        >
          {openMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
