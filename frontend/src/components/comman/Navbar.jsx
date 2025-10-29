import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-gray-800 to-gray-900 shadow-lg">
      <div className="w-11/12 mx-auto px-4 py-3 flex justify-between items-center h-16">
        <div className="flex items-center space-x-8">
          <Link to="/" className="text-2xl font-bold text-white hover:text-blue-400 transition-colors duration-300">
            Time Table Maker
          </Link>
          <div className="hidden md:flex space-x-6">
            <Link to="/login" className="text-white hover:text-blue-400 transition-colors duration-300 font-medium">
              Login
            </Link>
            <Link to="/signup" className="text-white hover:text-blue-400 transition-colors duration-300 font-medium">
              Sign Up
            </Link>
          </div>
        </div>
        {/* Mobile menu button - can be expanded later if needed */}
        <div className="md:hidden">
          <button className="text-white hover:text-blue-400 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
