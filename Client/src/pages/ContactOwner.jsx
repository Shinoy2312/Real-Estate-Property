import { useState, useEffect, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { UserContext } from "../Context/UserContext";

export default function ContactPage() {
  const { user } = useContext(UserContext);
  const location = useLocation();
  const navigate = useNavigate();
  const propertyName = location.state?.propertyName || "";

  const [formData, setFormData] = useState({
    propertyName: propertyName,
    yourName: user?.user_name || "",
    contactNumber: "",
    email: user?.email || "",
    message: "",
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      propertyName: propertyName,
      yourName: user?.user_name || "",
      email: user?.email || "",
    }));
  }, [user, propertyName]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await fetch("http://localhost:8000/contact/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => navigate("/"), 2000);
      } else {
        const data = await response.json();
        setError(data.error || "Failed to submit contact form");
      }
    } catch (error) {
      setError("Error submitting contact form. Please try again.");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-8 bg-white shadow-2xl rounded-2xl border border-gray-200">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Contact Us</h2>
      {submitted ? (
        <p className="text-green-600 font-semibold text-center">Thank you! Your message has been sent. Redirecting...</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && <p className="text-red-500 text-center font-semibold">{error}</p>}
          <div>
            <label className="block text-gray-700 font-medium">Property Name</label>
            <input
              type="text"
              name="propertyName"
              value={formData.propertyName}
              className="w-full p-3 border rounded-lg mt-1 bg-gray-100 cursor-not-allowed"
              readOnly
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium">Your Name</label>
            <input
              type="text"
              name="yourName"
              value={formData.yourName}
              className="w-full p-3 border rounded-lg mt-1 bg-gray-100 cursor-not-allowed"
              readOnly
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium">Contact Number</label>
            <input
              type="tel"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg mt-1"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              className="w-full p-3 border rounded-lg mt-1 bg-gray-100 cursor-not-allowed"
              readOnly
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg mt-1"
              rows="4"
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-gray-700 text-white py-2 font-semibold rounded hover:bg-gray-500 transition "
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
}