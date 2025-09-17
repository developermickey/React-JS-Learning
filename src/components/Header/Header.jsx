import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-indigo-500 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold text-white-600">
            Mukesh Pathak
          </div>

          {/* Navigation Links (desktop) */}
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-white-700 hover:text-indigo-600">
              Home
            </Link>
            <Link to="/about-us" className="text-white-700 hover:text-indigo-600">
              About
            </Link>
            <Link to="/contact-us" className="text-white-700 hover:text-indigo-600">
              Contact
            </Link>
          </nav>

          {/* Buttons (desktop) */}
          <div className="hidden md:flex space-x-4">
            <Link
              to="/login"
              className="px-4 py-2 border border-white text-white rounded-lg"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 bg-indigo-700 text-white rounded-lg hover:bg-indigo-700"
            >
              Signup
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none text-2xl"
            >
              {isOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          <Link to="/" className="block text-gray-700 hover:text-indigo-600">
            Home
          </Link>
          <Link to="/about-us" className="block text-gray-700 hover:text-indigo-600">
            About
          </Link>
          <Link to="/contact-us" className="block text-gray-700 hover:text-indigo-600">
            Contact
          </Link>
          <Link
            to="/login"
            className="block px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg text-center"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="block px-4 py-2 bg-indigo-600 text-white rounded-lg text-center"
          >
            Signup
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
