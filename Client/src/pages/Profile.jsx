import React, { useRef, useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { UserContext } from "../Context/UserContext";

function Profile() {
  const fileRef = useRef(null);
  const { user, setUser } = useContext(UserContext);
  const [loading, setLoading] = useState(false); // Loading state
  const [formData, setFormData] = useState({
    user_name: "",
    email: "",
    password: "",
    contact: "",
    image: "",
    imagePreview: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setFormData({
        user_name: user.user_name || "",
        email: user.email || "",
        contact: user.contact || "",
        password: "",
        image: user.image || "",
        imagePreview: user.image || "",
      });
    }
  }, [user]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        image: file,
        imagePreview: URL.createObjectURL(file),
      });
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true); // Set loading to true
    try {
      const token = localStorage.getItem("access_token");
      const formDataToSend = new FormData();
      formDataToSend.append("user_name", formData.user_name);
      formDataToSend.append("contact", formData.contact);
      if (formData.password) {
        formDataToSend.append("password", formData.password);
      }
      if (formData.image instanceof File) {
        formDataToSend.append("image", formData.image);
      }

      const response = await axios.put(
        "http://localhost:8000/user/update",
        formDataToSend,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Profile updated successfully!");
      setUser(response.data.data);

      setFormData((prevFormData) => ({
        ...prevFormData,
        password: "",
        image: response.data.data.image,
        imagePreview: response.data.data.image,
      }));

      setTimeout(() => {
        navigate("/");
      }, 500);
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile.");
    } finally {
      setLoading(false); // Set loading to false
    }
  };

  return (
    <div className="p-3 max-w-lg mx-auto">
      <h1 className="text-3xl font-semibold text-center my-7">Profile</h1>
      {user ? (
        <form className="flex flex-col gap-4" onSubmit={handleUpdate}>
          <input
            type="file"
            ref={fileRef}
            hidden
            accept="image/*"
            onChange={handleFileChange}
          />

          {/* Profile Image Section */}
          <div
            className="flex flex-col items-center cursor-pointer"
            onClick={() => fileRef.current.click()}
          >
            {formData.imagePreview ? (
              <img
                src={formData.imagePreview}
                alt="Profile"
                className="rounded-full h-32 w-32 object-cover border"
              />
            ) : (
              <FontAwesomeIcon
                icon={faUserCircle}
                size="5x"
                className="text-gray-900 h-39 w-32"
              />
            )}
            <p className="text-gray-600 text-sm mt-2">Set your image here</p>
          </div>

          {/* Input Fields */}
          <input
            type="text"
            placeholder="Username"
            id="user_name"
            value={formData.user_name}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            id="email"
            value={formData.email}
            className="border p-3 rounded-lg"
            disabled
          />
          <input
            type="text"
            placeholder="Contact"
            id="contact"
            value={formData.contact}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />
          <input
            type="password"
            placeholder="New Password"
            id="password"
            value={formData.password}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />
          <button
            type="submit"
            className="bg-slate-700 text-red-50 rounded-lg p-3 uppercase hover:opacity-95 disabled:opacity-70"
            disabled={loading} // Disable button while loading
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      ) : (
        <p className="text-center">Loading profile...</p>
      )}
    </div>
  );
}

export default Profile;
