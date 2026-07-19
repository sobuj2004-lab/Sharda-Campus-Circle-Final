import React from "react";
import { useAuth } from "../context/AuthContext";

const Profile = ({ setPage }) => {
  const { user, logout } = useAuth();
  const profile = JSON.parse(localStorage.getItem("profile"));

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">

        {/* Cover */}
        <div className="bg-indigo-600 h-40"></div>

        {/* Profile */}
        <div className="flex flex-col items-center -mt-16">

          <img
  src={profile?.photo || "https://i.pravatar.cc/200"}
  alt="Profile"
  className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
/>

          <h2 className="text-3xl font-bold mt-4">
            {user?.name || "Guest User"}
          </h2>

          <p className="text-gray-500">
            {user?.email}
          </p>

          <span className="mt-2 bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full">
            Student
          </span>
        </div>

        {/* Information */}
        <div className="grid md:grid-cols-2 gap-6 p-8">

          <div className="bg-gray-50 rounded-lg p-5 shadow">
            <h3 className="font-bold text-lg mb-3">
              Personal Information
            </h3>

            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>University:</strong> Sharda University</p>
            <p><strong>Department:</strong> Computer Science</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-5 shadow">
            <h3 className="font-bold text-lg mb-3">
              Statistics
            </h3>

            <p>📦 Listed Items : 0</p>
            <p>📚 Borrowed Items : 0</p>
            <p>⭐ Rating : 5.0</p>
          </div>

        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 pb-8">

          <button
            onClick={() => setPage("editProfile")}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
          >
            Edit Profile
          </button>

          <button
            onClick={() => setPage("changePassword")}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Change Password
          </button>

          <button
            onClick={logout}
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>

        </div>

      </div>
    </div>
  );
};

export default Profile;