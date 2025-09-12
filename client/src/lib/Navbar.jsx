import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, ChevronDown } from "lucide-react";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const links = [
    { to: "/", label: "Home" },
    { to: "/water", label: "Water Portal" },
    { to: "/citizen", label: "Citizen Portal" },
    { to: "/utility", label: "Utility Dashboard" },
    { to: "/logistics", label: "Logistics Portal" },
    { to: "/transport", label: "Transport Portal" },
  ];

  const linkClass =
    "px-4 py-2 rounded-lg transition-all duration-300 ease-in-out hover:bg-blue-700 hover:text-white hover:scale-105";
  const activeClass =
    "bg-blue-600 text-white font-semibold shadow-lg shadow-blue-300";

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

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search "
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Location and Sign In */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-gray-700 cursor-pointer">
                <span>Bareilly</span>
                <ChevronDown className="h-4 w-4" />
              </div>
              {/* <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors">
                Sign in
              </button> */}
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
        {/* Brand / Logo */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-2xl font-bold text-blue-400 tracking-wide"
        >
        </motion.div>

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

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-700 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu Drawer */}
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