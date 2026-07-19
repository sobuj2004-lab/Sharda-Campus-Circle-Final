import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const ChangePassword = ({ setPage }) => {
  const { user } = useAuth();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("No user found.");
      return;
    }

    if (savedUser.password !== oldPassword) {
      alert("Old password is incorrect.");
      return;
    }

    if (newPassword.length < 6) {
      alert("New password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match.");
      return;
    }

    const updatedUser = {
      ...savedUser,
      password: newPassword,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Password changed successfully!");

    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");

    setPage("profile");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      <div className="max-w-lg mx-auto bg-white rounded-xl shadow-lg p-8">

        <h2 className="text-3xl font-bold text-center mb-8">
          Change Password
        </h2>

        <div className="space-y-5">

          <input
            type="password"
            placeholder="Current Password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="password"
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <button
            onClick={handleChangePassword}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
          >
            Update Password
          </button>

          <button
            onClick={() => setPage("profile")}
            className="w-full bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600"
          >
            Back to Profile
          </button>

        </div>

      </div>

    </div>
  );
};

export default ChangePassword;