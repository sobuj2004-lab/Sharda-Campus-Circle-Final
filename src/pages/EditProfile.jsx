import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const EditProfile = ({ setPage }) => {
  const { user } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    university: "",
    bio: "",
    photo: "",
  });

  useEffect(() => {
    const savedProfile = JSON.parse(
  localStorage.getItem(`profile_${user.email}`)
);

    if (savedProfile) {
      setForm(savedProfile);
    } else {
      setForm({
        name: user?.name || "",
        email: user?.email || "",
        phone: "",
        department: "Computer Science",
        university: "Sharda University",
        bio: "",
        photo: "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        photo: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    localStorage.setItem(`profile_${user.email}`, JSON.stringify(form));

    alert("Profile Updated Successfully!");

    setPage("profile");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center mb-8">
          Edit Profile
        </h1>

        <div className="flex flex-col items-center mb-8">

          <img
            src={form.photo || "https://i.pravatar.cc/200"}
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover border-4 border-indigo-600 shadow-lg"
          />

          <label className="mt-5">

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="hidden"
            />

            <span className="bg-indigo-600 text-white px-5 py-2 rounded-lg cursor-pointer hover:bg-indigo-700">
              Upload Photo
            </span>

          </label>

        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="university"
            placeholder="University"
            value={form.university}
            onChange={handleChange}
            className="border p-3 rounded-lg md:col-span-2"
          />

          <textarea
            name="bio"
            rows="4"
            placeholder="Write your Bio..."
            value={form.bio}
            onChange={handleChange}
            className="border p-3 rounded-lg md:col-span-2"
          />

        </div>

        <div className="flex gap-4 mt-8">

          <button
            onClick={handleSave}
            className="flex-1 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
          >
            Save Profile
          </button>

          <button
            onClick={() => setPage("profile")}
            className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600"
          >
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
};

export default EditProfile;