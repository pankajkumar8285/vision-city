import { useContext, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { AuthContext } from "./context/AuthContext.jsx";

import { Navbar } from "./lib/Navbar.jsx";
import { CitizenNav } from "./lib/CitizenNav.jsx";

import { HomePage } from "./components/HomePage.jsx";
import { CitizenPortal } from "./components/CitizenPortal.jsx";
import { UtilityDashboard } from "./components/UtilityDashboard.jsx";
import { LogisticsPortal } from "./components/LogisticsPortal.jsx";
import { TransportPortal } from "./components/TransportPortal.jsx";
import { WaterPortal } from "./components/WaterPortal.jsx";
import CitizenLogin from "./components/CitizenLogin.jsx";
import { CitizenTransport } from "./components/CitizenTransport.jsx";
import { CitizenBillAnalyzer } from "./components/CitizenBillAnalyzer.jsx";
import { CitizenWater } from "./components/CitizenWater.jsx";

const pageVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  exit: { opacity: 0, y: -30, transition: { duration: 0.4, ease: "easeIn" } },
};

// 🔹 Logout component
function Logout() {
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    logout(); // clear session/context
  }, [logout]);

  return <Navigate to="/" replace />; // redirect home
}

export default function App() {
  const location = useLocation();
  const { isAuthenticated } = useContext(AuthContext);

  // Show CitizenNav only for /citizen routes
  const isCitizenRoute = location.pathname.startsWith("/citizen");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Top Navbar (switch based on route) */}
      <motion.div
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 80 }}
        className="sticky top-0 z-50 shadow-md bg-white/80 backdrop-blur-lg"
      >
        {isCitizenRoute ? <CitizenNav /> : <Navbar />}
      </motion.div>

      {/* Page Transitions */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Home */}
          <Route
            path="/"
            element={
              <motion.div
                variants={pageVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="p-6"
              >
                <HomePage />
              </motion.div>
            }
          />

          {/* Water */}
          <Route
            path="/water"
            element={
              <motion.div
                variants={pageVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="p-6"
              >
                <WaterPortal />
              </motion.div>
            }
          />
          <Route
            path="/utility"
            element={
                <motion.div
                  variants={pageVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="p-6"
                >
                  <UtilityDashboard />
                </motion.div>
            }
          />

          {/* Login/Register */}
          <Route path="/auth" element={<CitizenLogin />} />

          {/* ----------------- CITIZEN PORTAL ROUTES ----------------- */}
          <Route
            path="/citizen"
            element={
              isAuthenticated ? (
                <motion.div
                  variants={pageVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="p-6"
                >
                  <CitizenPortal />
                </motion.div>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          <Route
            path="/citizen-water"
            element={
              isAuthenticated ? (
                <motion.div
                  variants={pageVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="p-6"
                >
                  <CitizenWater />
                </motion.div>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          <Route
            path="/citizen-transport"
            element={
              isAuthenticated ? (
                <motion.div
                  variants={pageVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="p-6"
                >
                  <CitizenTransport />
                </motion.div>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />

          <Route
            path="/citizen-bill"
            element={
              isAuthenticated ? (
                <motion.div
                  variants={pageVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="p-6"
                >
                  <CitizenBillAnalyzer />
                </motion.div>
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          {/* --------------------------------------------------------- */}

          {/* Logistics Portal */}
          <Route
            path="/logistics"
            element={
                <motion.div
                  variants={pageVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="p-6"
                >
                  <LogisticsPortal />
                </motion.div>
            }
          />

          {/* Transport Portal */}
          <Route
            path="/transport"
            element={
                <motion.div
                  variants={pageVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="p-6"
                >
                  <TransportPortal />
                </motion.div>
            }
          />

          {/* Logout */}
          <Route path="/logout" element={<Logout />} />

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
