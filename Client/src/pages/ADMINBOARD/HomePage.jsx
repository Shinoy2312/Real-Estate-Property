import React, { useEffect, useState } from "react";
import { FaUsers, FaClipboardList, FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { MdRealEstateAgent } from "react-icons/md";

function HomePage() {
  const navigate = useNavigate();
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalListings, setTotalListings] = useState(0);
  const [messageCount, setMessageCount] = useState(0);

  useEffect(() => {
    setTotalUsers(localStorage.getItem("totalUsers") || 0);
    setTotalListings(localStorage.getItem("totalListings") || 0);
    setMessageCount(localStorage.getItem("totalMessages") || 0);
  }, []);

  return (
    <div className="bg-slate-100 min-h-screen mt-[50px] flex flex-col items-center px-4 py-10 md:px-8">
      {/* 🏡 Header Section */}
      <div className="text-center max-w-3xl mb-8 flex flex-col items-center">
        {/* 🏠 Real Estate Icon */}
        <MdRealEstateAgent className="text-blue-900 text-6xl mb-2" />
        <h1 className="text-gray-700 font-bold text-3xl lg:text-4xl">
          Welcome to <span className="text-slate-500">Dashboard</span>
        </h1>
        <h4 className="text-slate-600 font-semibold text-base lg:text-lg mt-1">
          Manage Your Data Efficiently
        </h4>
        <p className="text-gray-700 text-sm lg:text-base mt-3 leading-relaxed">
          <span className="font-semibold text-slate-700">Star Estate</span>{" "}
          helps you find the perfect property with verified listings, expert
          insights, and a seamless experience.
        </p>
      </div>

      {/* 📊 Stats Section */}
      <div className="max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-6">
        {/* Users Card */}
        <div className="bg-slate-200 p-5 rounded-xl shadow-md flex flex-col items-center justify-center text-center hover:scale-105 transition-all duration-300 border border-slate-300">
          <FaUsers className="text-gray-500 text-5xl mb-2" />
          <h2 className="text-gray-600 text-lg font-bold">Total Users</h2>
          <p className="text-gray-800 text-2xl font-extrabold mt-1">
            {totalUsers}
          </p>
        </div>

        {/* Listings Card */}
        <div className="bg-slate-200 p-5 rounded-xl shadow-md flex flex-col items-center justify-center text-center hover:scale-105 transition-all duration-300 border border-slate-300">
          <FaClipboardList className="text-gray-500 text-5xl mb-2" />
          <h2 className="text-gray-600 text-lg font-bold">Total Listings</h2>
          <p className="text-gray-800 text-2xl font-extrabold mt-1">
            {totalListings}
          </p>
        </div>
      </div>

      {/* ⚡ Quick Actions & 🔔 Notification */}
      <div className="max-w-3xl mt-10 text-center flex flex-col items-center">
        <h3 className="text-slate-700 text-lg font-bold mb-4">Quick Actions</h3>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button
            className="bg-slate-700 text-white py-3 px-6 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-all shadow-md transform hover:scale-105"
            onClick={() => navigate("/manage-user")}
          >
            Manage Users
          </button>
          <button
            className="bg-slate-700 text-white py-3 px-6 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-all shadow-md transform hover:scale-105"
            onClick={() => navigate("/create-listing")}
          >
            Create Listing
          </button>

          {/* 🔔 Notification Bell */}
          <button
            className="relative text-gray-600 hover:text-gray-800 flex items-center justify-center"
            onClick={() => navigate("/dashboard/user")}
          >
            <FaBell className="text-5xl" />
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
