import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function SignUp() {
  const [formData, setformData] = useState({
    user_name: "",
    email: "",
    password: "",
    contact: "",
    role: "",
    image: null,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const formDataObj = new FormData();
    formDataObj.append("user_name", formData.user_name);
    formDataObj.append("email", formData.email);
    formDataObj.append("password", formData.password);
    formDataObj.append("contact", formData.contact);

    if (formData.image) {
      formDataObj.append("image", formData.image);
    }

    try {
      const response = await axios.post(
        "http://localhost:8000/user/register",
        formDataObj,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      if (response.data.status) {
        setSuccess("User registered successfully!");
        setTimeout(() => navigate("/sign-in"), 2000);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError("Registration failed. Please try again.");
    }
  };

  return (
    <div className="p-3 max-w-lg mx-auto mt-[120px]">
      <h1 className="text-3xl text-center font-semibold my-7">Sign Up</h1>
      {error && <p className="text-red-500 bg-red-100 p-3 rounded-lg">{error}</p>}
      {success && <p className="text-green-600 bg-green-100 p-3 rounded-lg">{success}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Username..."
          className="border p-3 rounded-lg"
          name="user_name"
          value={formData.user_name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          placeholder="email@.com..."
          className="border p-3 rounded-lg"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          placeholder="Enter your password..."
          className="border p-3 rounded-lg"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          placeholder="Contact number..."
          className="border p-3 rounded-lg"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          required
        />

        <button className="bg-slate-700 text-white p-3 rounded-lg uppercase hover:opacity-95 disabled:opacity-70">
          Sign Up
        </button>
      </form>

      <div className="flex gap-2 mt-5">
        <p>Have an account?</p>
        <Link to={"/sign-in"}>
          <span className="text-blue-700">Sign In</span>
        </Link>
      </div>
    </div>
  );
}

export default SignUp;
