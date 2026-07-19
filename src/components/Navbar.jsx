import React from "react";
import {
  ShoppingBag,
  House,
  LayoutDashboard,
  PlusCircle,
  Bell,
  User,
  LogOut,
  LogIn,
  UserPlus,
} from "lucide-react";

const Navbar = ({ setPage, logout, isLoggedIn, setAuthPage }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div
            onClick={() => setPage("home")}
            className="flex items-center cursor-pointer"
          >
            <ShoppingBag className="text-indigo-600" size={34} />
            <span className="ml-3 text-2xl font-bold text-gray-800">
              CampusCircles
            </span>
          </div>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-6">

            <button
              onClick={() => setPage("home")}
              className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
            >
              <House size={20} />
              Home
            </button>

            <button
              onClick={() => setPage("addItem")}
              className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
            >
              <PlusCircle size={20} />
              List Item
            </button>

            <button
              onClick={() => setPage("dashboard")}
              className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
            >
              <LayoutDashboard size={20} />
              Dashboard
            </button>

            <button
              className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
            >
              <Bell size={20} />
              Notifications
            </button>

            <button
              className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
            >
              <User size={20} />
              Profile
            </button>
          </div>

          {/* Login / Logout */}
          <div className="flex items-center gap-3">

            {isLoggedIn ? (
              <button
                onClick={logout}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
              >
                <LogOut size={18} />
                Logout
              </button>
            ) : (
              <>
                <button
                  onClick={() => setAuthPage("login")}
                  className="flex items-center gap-2 border border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-lg transition"
                >
                  <LogIn size={18} />
                  Login
                </button>

                <button
                  onClick={() => setAuthPage("signup")}
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
                >
                  <UserPlus size={18} />
                  Signup
                </button>
              </>
            )}

          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;