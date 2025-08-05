import React, { useEffect, useState } from "react";
import axios from "axios";

function UpdateUser() {
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const storedToken = localStorage.getItem("access_token");

  useEffect(() => {
    fetchUsers();
    fetchMessages();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:8000/user/clients",
        {},
        {
          headers: { Authorization: `Bearer ${storedToken}` },
        }
      );
      setUsers(response.data.data || []);
      localStorage.setItem("totalUsers", response.data.data.length);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
    setLoading(false);
  };

  const fetchMessages = async () => {
    try {
      const response = await axios.get("http://localhost:8000/contact/all", {
        headers: { Authorization: `Bearer ${storedToken}` },
      });
      setMessages(response.data || []);
      
      // Store the message count in localStorage
      localStorage.setItem("totalMessages", response.data.length);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };
  

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center">
      <h2 className="text-3xl font-bold text-slate-700 mb-6">User Details</h2>
      {loading ? (
        <p className="text-center text-gray-600">Loading users...</p>
      ) : (
        <div className="w-full max-w-5xl overflow-x-auto">
          <table className="w-full bg-white shadow-md rounded-lg text-left">
            <thead>
              <tr className="bg-slate-500 text-white">
                <th className="py-3 px-4 text-center">Profile</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user._id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-center">
                      <img
                        src={user.image || "https://via.placeholder.com/50"}
                        alt="Profile"
                        className="w-12 h-12 rounded-full mx-auto"
                      />
                    </td>
                    <td className="py-3 px-4">{user.user_name}</td>
                    <td className="py-3 px-4">{user.email}</td>
                    <td className="py-3 px-4">{user.contact}</td>
                    <td className="py-3 px-4 capitalize">{user.role}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* User Messages Table */}
      <div className="max-w-5xl mt-8 w-full">
        <h3 className="text-2xl font-bold text-gray-700 mb-4">User Messages</h3>
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow-md rounded-lg text-left">
            <thead>
              <tr className="bg-gray-500 text-white">
                <th className="py-3 px-4">Property Name</th>
                <th className="py-3 px-4">Your Name</th>
                <th className="py-3 px-4">Contact Number</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Message</th>
              </tr>
            </thead>
            <tbody>
              {messages.length > 0 ? (
                messages.map((msg) => (
                  <tr key={msg._id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{msg.propertyName}</td>
                    <td className="py-3 px-4">{msg.yourName}</td>
                    <td className="py-3 px-4">{msg.contactNumber}</td>
                    <td className="py-3 px-4">{msg.email}</td>
                    <td className="py-3 px-4">{msg.message}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500">
                    No messages found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UpdateUser;