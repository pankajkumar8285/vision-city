import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Lock, Phone } from "lucide-react";
import { AuthContext } from "../context/AuthContext.jsx";

const backendUrl = "http://localhost:5500/api/v1/user";

export default function CitizenLogin() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", identifier: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isLogin) {
        // LOGIN
        const res = await axios.post(`${backendUrl}/login`, {
          identifier: formData.identifier,
          password: formData.password,
        });

        login(res.data.token); // save token in context
        setSuccess("Login successful ✅");
        navigate("/citizen"); // navigate to citizen portal
        // Check if survey exists
      const surveyRes = await axios.get("http://localhost:5500/api/v1/surveys/check", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (surveyRes.data.hasSurvey) {
        navigate("/citizen"); // Already submitted → Citizen Portal
      } else {
        navigate("/survey"); // Not submitted → Survey Form
      }

      } else {
        // REGISTER
        const res = await axios.post(`${backendUrl}/register`, {
          fullname: formData.name,
          phoneNumber: formData.phone,
          email: formData.identifier,
          password: formData.password,
        });
        setSuccess(res.data.message || "Account created successfully 🎉");
      }

      setFormData({ name: "", identifier: "", phone: "", password: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${backendUrl}/google`; // Replace with your OAuth route
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-blue-100 via-white to-purple-100 px-4">
      <motion.div
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 relative overflow-hidden"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Tabs */}
        <div className="flex justify-center mb-6 bg-gray-100 rounded-full p-1">
          <button
            onClick={() => setIsLogin(true)}
            className={`px-6 py-2 font-semibold rounded-full transition-all ${
              isLogin ? "bg-blue-600 text-white shadow-lg" : "text-gray-600"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`px-6 py-2 font-semibold rounded-full transition-all ${
              !isLogin ? "bg-blue-600 text-white shadow-lg" : "text-gray-600"
            }`}
          >
            Register
          </button>
        </div>

        {/* Form */}
        <AnimatePresence mode="wait">
          <motion.form
            key={isLogin ? "login" : "register"}
            onSubmit={handleSubmit}
            className="space-y-4"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {!isLogin && (
              <>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-10 py-2 focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="10-digit phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-10 py-2 focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              </>
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                name="identifier"
                placeholder="Email or Phone Number"
                value={formData.identifier}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-10 py-2 focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-10 py-2 focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {error && <p className="text-red-600 text-sm">{error}</p>}
            {success && <p className="text-green-600 text-sm">{success}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 shadow-md transition-all"
            >
              {loading ? "Processing..." : isLogin ? "Login" : "Register"}
            </button>
          </motion.form>
        </AnimatePresence>

        {/* Divider */}
        <div className="flex items-center my-5">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="px-2 text-gray-500 text-sm">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition-all"
        >
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Sign in with Google
        </button>

        {/* Switch login/register link */}
        <p className="mt-4 text-center text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-600 font-semibold hover:underline"
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
