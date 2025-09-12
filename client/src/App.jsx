import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "./lib/Navbar.jsx";
import { HomePage } from "./components/HomePage.jsx";
import { CitizenPortal } from "./components/CitizenPortal.jsx";
import { UtilityDashboard } from "./components/UtilityDashboard.jsx";
import { LogisticsPortal } from "./components/LogisticsPortal.jsx";
import { TransportPortal } from "./components/TransportPortal.jsx";
import { WaterPortal} from "./components/WaterPortal.jsx";
import { CitizenLogin } from "./components/CitizenLogin.jsx";
import { CreateAccount } from "./components/CreateAccount.jsx";

const pageVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  exit: { opacity: 0, y: -30, transition: { duration: 0.4, ease: "easeIn" } },
};

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Navbar */}
      <motion.div
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 80 }}
        className="sticky top-0 z-50 shadow-md bg-white/80 backdrop-blur-lg"
      >
        <Navbar />
      </motion.div>

      {/* Page Transitions */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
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
            path="/citizen"
            element={
              <motion.div
                variants={pageVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="p-6"
              >
                <CitizenLogin />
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
           <Route
            path="/register"
            element={
              <motion.div
                variants={pageVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="p-6"
              >
                <CreateAccount />
              </motion.div>
            }
          />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
