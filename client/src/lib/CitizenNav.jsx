import { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, User, Settings, LogOut } from "lucide-react";
import { AuthContext } from "../context/AuthContext.jsx"; // adjust path if needed

export function CitizenNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const { logout } = useContext(AuthContext); // ✅ use logout from context
  const navigate = useNavigate();

  const links = [
    { to: "/citizen", label: "Dashboard" },
    { to: "/citizen-water", label: "Water Manage" },
    { to: "/citizen-transport", label: "Transport Manage" },
    { to: "/citizen-bill", label: "Bill Analyzer" },
  ];

  const linkClass =
    "px-4 py-2 rounded-lg transition-all duration-300 ease-in-out hover:bg-blue-700 hover:text-white hover:scale-105";
  const activeClass =
    "bg-blue-600 text-white font-semibold shadow-lg shadow-blue-300";

  const handleUserDropdownToggle = () => {
    setUserDropdownOpen(!userDropdownOpen);
  };

  const handleDropdownItemClick = () => {
    setUserDropdownOpen(false);
  };

  // ✅ Logout handler
  const handleLogout = () => {
    logout(); // clears authentication state
    navigate("/"); // redirect to home page
  };

  return (
    <>
      {/* Top Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-2xl font-bold">
                <img
                  src="/assets/logo.png"
                  alt="Water Resource"
                  className="w-full h-15 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Title */}
            <div className="flex-1 text-center">
              <h1 className="text-xl font-semibold text-gray-800">
                Citizen Dashboard
              </h1>
            </div>

            {/* User Dropdown and Location */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-gray-700 cursor-pointer">
                <span>Bareilly</span>
                <ChevronDown className="h-4 w-4" />
              </div>

              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={handleUserDropdownToggle}
                  className="flex items-center space-x-1 bg-gray-100 hover:bg-gray-200 p-2 rounded-md transition-colors"
                >
                  <User className="h-6 w-6 text-gray-600" />
                  <ChevronDown className="h-4 w-4 text-gray-600" />
                </button>

                {/* User Dropdown Menu */}
                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50"
                    >
                      <div className="py-1">
                        <NavLink
                          to="/profile"
                          onClick={handleDropdownItemClick}
                          className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          <User className="h-4 w-4 mr-3" />
                          Profile
                        </NavLink>
                        <NavLink
                          to="/change-password"
                          onClick={handleDropdownItemClick}
                          className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          <Settings className="h-4 w-4 mr-3" />
                          Change Password
                        </NavLink>
                        <hr className="border-gray-200 my-1" />
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut className="h-4 w-4 mr-3" />
                          Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 15 }}
        className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-gray-900/80 text-gray-200 backdrop-blur-md shadow-md"
      >
        {/* Desktop Links */}
        <div className="hidden md:flex gap-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `${linkClass} ${isActive ? activeClass : ""}`
              }
            >
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                {link.label}
              </motion.span>
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-700 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.3 }}
              className="absolute top-full right-0 w-64 bg-gray-900 text-gray-200 shadow-lg rounded-b-lg md:hidden"
            >
              <div className="flex flex-col p-4 gap-2">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `${linkClass} ${isActive ? activeClass : ""}`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
