import React, { useEffect, useState } from "react";
import axios from "axios";

function UpdateUser() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState(null); // Track which user is being deleted
  const storedToken = localStorage.getItem("access_token");

  useEffect(() => {
    fetchUsers();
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
    } catch (error) {
      console.error("Error fetching users:", error);
    }
    setLoading(false);
  };

  const deleteUser = async (userId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    setDeletingUserId(userId); // Set loading state for the deleting user

    try {
      const response = await axios.delete(`http://localhost:8000/user/delete/${userId}`, {
        headers: { Authorization: `Bearer ${storedToken}` },
      });

      if (response.data.status) {
        alert("User deleted successfully");
        setUsers(users.filter((user) => user._id !== userId)); // Remove from UI
      } else {
        alert("Failed to delete user");
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user");
    }

    setDeletingUserId(null); // Reset loading state after deletion
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center">
      <h2 className="text-3xl font-bold text-slate-700 mb-6">User Management</h2>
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
                <th className="py-3 px-4 text-center">Actions</th>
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
                    <td className="py-3 px-4">
                      <button
                        onClick={() => deleteUser(user._id)}
                        disabled={deletingUserId === user._id}
                        className={`px-3 py-1 rounded text-white ${
                          deletingUserId === user._id ? "bg-gray-400" : "bg-red-500 hover:bg-red-600"
                        }`}
                      >
                        {deletingUserId === user._id ? "Deleting..." : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default UpdateUser;
