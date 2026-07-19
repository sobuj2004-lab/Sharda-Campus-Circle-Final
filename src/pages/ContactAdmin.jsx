import React, { useState } from "react";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaUniversity,
  FaClock,
  FaUserShield,
} from "react-icons/fa";

const ContactAdmin = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("✅ Message Sent Successfully!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-100 py-12 px-4">

      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Header */}

        <div className="bg-gradient-to-r from-indigo-700 to-blue-700 text-white py-10 text-center">

          <img
            src="/admin.jpg"
            alt="Admin"
            className="w-40 h-40 rounded-full mx-auto border-4 border-white shadow-xl object-cover"
          />

          <h1 className="text-4xl font-bold mt-5">
            Sobuj Kumar Roy
          </h1>

          <p className="text-xl mt-2 flex justify-center items-center gap-2">
            <FaUserShield />
            Administrator - Sharda CampusCircle
          </p>

          <span className="inline-block mt-5 bg-green-500 px-4 py-2 rounded-full font-semibold">
            🟢 Online
          </span>

        </div>

        <div className="grid md:grid-cols-2 gap-10 p-10">

          {/* Left Side */}

          <div>

            <h2 className="text-3xl font-bold text-indigo-700 mb-8">
              Contact Information
            </h2>

            <div className="space-y-6 text-lg">

              <div className="flex items-center gap-4">

                <FaEnvelope
                  className="text-blue-600"
                  size={28}
                />

                <div>

                  <h3 className="font-bold">
                    Email
                  </h3>

                  <a
                    href="mailto:sobujkumarroy2004@gmail.com"
                    className="text-blue-600 hover:underline"
                  >
                    sobujkumarroy2004@gmail.com
                  </a>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <FaPhoneAlt
                  className="text-green-600"
                  size={28}
                />

                <div>

                  <h3 className="font-bold">
                    Phone
                  </h3>

                  <a
                    href="tel:+918116787928"
                    className="text-blue-600 hover:underline"
                  >
                    +91 8116787928
                  </a>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <FaUniversity
                  className="text-indigo-600"
                  size={28}
                />

                <div>

                  <h3 className="font-bold">
                    University
                  </h3>

                  <p>
                    Sharda University
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <FaMapMarkerAlt
                  className="text-red-600"
                  size={28}
                />

                <div>

                  <h3 className="font-bold">
                    Location
                  </h3>

                  <p>
                    Greater Noida, Uttar Pradesh
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <FaClock
                  className="text-yellow-600"
                  size={28}
                />

                <div>

                  <h3 className="font-bold">
                    Support Hours
                  </h3>

                  <p>
                    Monday – Friday
                  </p>

                  <p>
                    09:00 AM – 06:00 PM
                  </p>

                </div>

              </div>

            </div>

            {/* Buttons */}

            <div className="flex flex-wrap gap-4 mt-10">

              <a
                href="mailto:sobujkumarroy2004@gmail.com"
                className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
              >
                <FaEnvelope size={22} />
                Email
              </a>

              <a
                href="tel:+918116787928"
                className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition"
              >
                <FaPhoneAlt size={20} />
                Call
              </a>

              <a
                href="https://wa.me/918116787928"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl transition"
              >
                <FaWhatsapp size={24} />
                WhatsApp
              </a>

            </div>

          </div>

          {/* Right Side */}

          <div>

            <h2 className="text-3xl font-bold text-indigo-700 mb-8">
              Send Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />

              <textarea
                rows="6"
                name="message"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              ></textarea>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl text-lg font-semibold transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ContactAdmin;