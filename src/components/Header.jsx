import React from "react";
import logo from "../assets/sharda-logo.jpg";

const Header = ({ setPage, logout, isLoggedIn, setAuthPage }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">

          {/* Logo Section */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => setPage("home")}
          >
            <img
              src={logo}
              alt="Sharda University"
              className="h-14 w-auto object-contain"
            />

            <div className="ml-4">

              <h1 className="text-3xl font-bold">
                <span className="text-indigo-600">
                  Sharda
                </span>{" "}
                <span className="text-gray-800">
                  CampusCircle
                </span>
              </h1>

              <p className="text-xs text-gray-500">
                
              </p>

            </div>
          </div>

          {/* Navigation */}
<div className="flex items-center space-x-8">

  <button
    onClick={() => {
      setPage("home");

      setTimeout(() => {
        document
          .getElementById("available-items")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }, 100);
    }}
    className="text-gray-700 font-semibold hover:text-indigo-600 transition"
  >
    Browse Items
  </button>

  <button
    onClick={() => setPage("addItem")}
    className="text-gray-700 font-semibold hover:text-indigo-600 transition"
  >
    List an Item
  </button>

  <button
    onClick={() => setPage("admin")}
    className="text-gray-700 font-semibold hover:text-indigo-600 transition"
  >
    Contact Admin
  </button>

  {isLoggedIn ? (
    <>
      <button
        onClick={() => setPage("dashboard")}
        className="text-gray-700 font-semibold hover:text-indigo-600 transition"
      >
        Dashboard
      </button>

      <button
        onClick={() => setPage("profile")}
        className="text-gray-700 font-semibold hover:text-indigo-600 transition"
      >
        My Profile
      </button>

      <button
        onClick={logout}
        className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-semibold"
      >
        Logout
      </button>
    </>
  ) : (
    <>
      <button
        onClick={() => setAuthPage("login")}
        className="border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white px-5 py-2 rounded-lg font-semibold"
      >
        Login
      </button>

      <button
        onClick={() => setAuthPage("signup")}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-semibold"
      >
        Signup
      </button>
    </>
  )}

</div>

        </div>
      </nav>
    </header>
  );
};

export default Header;