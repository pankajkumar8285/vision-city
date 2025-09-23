import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const backendUrl = "http://localhost:5500/api/v1/surveys";

export function CitizenSurveys() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    waterSource: "",
    familyMembers: "",
    dailyUse: "",
  });
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fetchSurveys = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) return;

      const res = await axios.get(backendUrl, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSurveys(res.data.surveys);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSurveys();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      if (!token) throw new Error("User not authenticated");

      const res = await axios.post(backendUrl, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert(res.data.message || "Survey submitted successfully ✅");
      setFormData({ waterSource: "", familyMembers: "", dailyUse: "" });

      // Redirect to Citizen Portal after successful submission
      navigate("/citizen");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.message || "Failed to submit survey");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col items-center justify-center px-4 py-8 gap-8">
      {/* Survey Form */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Water Inquiry Survey</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Water Source */}
          <div className="space-y-2">
            <label className="block text-gray-700 font-medium">Water Source</label>
            <div className="flex gap-4">
              {["government", "private", "both"].map((source) => (
                <label key={source} className="flex items-center gap-2 text-gray-700">
                  <input
                    type="radio"
                    name="waterSource"
                    value={source}
                    checked={formData.waterSource === source}
                    onChange={handleChange}
                    className="accent-blue-600"
                    required
                  />
                  {source.charAt(0).toUpperCase() + source.slice(1)}
                </label>
              ))}
            </div>
          </div>

          {/* Family Members */}
          <div className="space-y-1">
            <label htmlFor="familyMembers" className="block text-gray-700 font-medium">
              Number of Family Members
            </label>
            <input
              id="familyMembers"
              name="familyMembers"
              type="number"
              placeholder="e.g. 5"
              value={formData.familyMembers}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* Daily Water Use */}
          <div className="space-y-1">
            <label htmlFor="dailyUse" className="block text-gray-700 font-medium">
              Daily Water Use (Liters)
            </label>
            <input
              id="dailyUse"
              name="dailyUse"
              type="number"
              placeholder="e.g. 200"
              value={formData.dailyUse}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition duration-200 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Survey"}
          </button>
        </form>
      </div>

      {/* User's Previous Surveys */}
      {surveys.length > 0 && (
        <div className="w-full max-w-lg">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Surveys</h2>
          <div className="flex flex-col gap-3">
            {surveys.map((s) => (
              <div key={s._id} className="bg-white rounded-xl shadow p-4 border border-gray-200">
                <p><strong>Water Source:</strong> {s.waterSource}</p>
                <p><strong>Family Members:</strong> {s.familyMembers}</p>
                <p><strong>Daily Use:</strong> {s.dailyUse} liters</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
