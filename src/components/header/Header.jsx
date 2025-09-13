import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-gradient-to-r from-purple-900 to-blue-900 text-white relative">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img src="logo.png" alt="Logo" className="w-10 h-10 object-contain" />
          <span className="font-bold text-lg">Password Manager</span>
        </div>

        {/* Nav Buttons */}
        <div className="space-x-6">
          <Link
            to="/login"
            className="px-10 py-4 text-base border border-white rounded-xl hover:bg-white hover:text-purple-700 transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-10 py-4 text-base bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Soft fading underline */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
    </header>
  );
}
