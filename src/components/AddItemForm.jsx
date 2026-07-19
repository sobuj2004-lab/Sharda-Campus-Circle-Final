import React, { useState } from "react";

const AddItemForm = ({ onAddItem }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [condition, setCondition] = useState("Like New");
  const [description, setDescription] = useState("");
  const [contact, setContact] = useState("");
  const [location, setLocation] = useState("");
  const [availableDate, setAvailableDate] = useState("");
  const [isDonation, setIsDonation] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !name ||
      !category ||
      !condition ||
      !description ||
      !contact ||
      !location
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const imageUrl = photo
      ? URL.createObjectURL(photo)
      : `https://placehold.co/600x400?text=${name}`;

    const currentUser = JSON.parse(localStorage.getItem("user"));

    const newItem = {
      name,
      category,
      condition,
      description,
      contact,
      location,
      availableDate,
      isDonation,
      imageUrl,
      owner: currentUser?.email || "Guest",
    };

    onAddItem(newItem);

    alert("Item Added Successfully!");

    setName("");
    setCategory("Electronics");
    setCondition("Like New");
    setDescription("");
    setContact("");
    setLocation("");
    setAvailableDate("");
    setIsDonation(false);
    setPhoto(null);
    setPreview("");
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-3xl">

      <div className="bg-white shadow-2xl rounded-2xl p-8">

        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">
          Add New Item
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

                {/* Item Name */}
          <div>
            <label className="block font-semibold mb-2">Item Name</label>
            <input
              type="text"
              placeholder="Enter Item Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block font-semibold mb-2">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded-lg px-4 py-3"
            >
              <option>Electronics</option>
              <option>Textbooks</option>
              <option>Lab Equipment</option>
              <option>Apparel</option>
              <option>Other</option>
            </select>
          </div>

          {/* Condition */}
          <div>
            <label className="block font-semibold mb-2">Condition</label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="w-full border rounded-lg px-4 py-3"
            >
              <option>Like New</option>
              <option>Very Good</option>
              <option>Good</option>
              <option>Fair</option>
              <option>Used</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold mb-2">Description</label>
            <textarea
              rows="4"
              placeholder="Write item description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-lg px-4 py-3"
            ></textarea>
          </div>

          {/* Contact */}
          <div>
            <label className="block font-semibold mb-2">
              Contact Number
            </label>
            <input
              type="text"
              placeholder="Enter Contact Number"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          {/* Pickup Location */}
          <div>
            <label className="block font-semibold mb-2">
              Pickup Location
            </label>
            <input
              type="text"
              placeholder="Block / Hostel / Room"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          {/* Available Date */}
          <div>
            <label className="block font-semibold mb-2">
              Available Date
            </label>
            <input
              type="date"
              value={availableDate}
              onChange={(e) => setAvailableDate(e.target.value)}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block font-semibold mb-2">
              Upload Photo
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="w-full border rounded-lg px-4 py-3"
            />

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-4 h-52 rounded-xl border object-cover"
              />
            )}
          </div>

          {/* Donation */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={isDonation}
              onChange={(e) => setIsDonation(e.target.checked)}
            />

            <label>This item is free to donate</label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl text-lg font-bold transition"
          >
            Add Item
          </button>

        </form>

      </div>

    </div>
  );
};

export default AddItemForm;