import React, { useState } from "react";
import { Link } from "react-router-dom"; // if using react-router-dom

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold">
           My Todo List
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-gray-200">List</Link>
            <Link to="/add" className="hover:text-gray-200">Add List</Link>
            <Link to="/profile" className="hover:text-gray-200">Profile</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
            >
              {isOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-blue-700 px-4 py-3 space-y-2">
          <Link
            to="/list"
            className="block hover:text-gray-200"
            onClick={() => setIsOpen(false)}
          >
            List
          </Link>
          <Link
            to="/profile"
            className="block hover:text-gray-200"
            onClick={() => setIsOpen(false)}
          >
            Profile
          </Link>
          <Link
            to="/addlist"
            className="block hover:text-gray-200"
            onClick={() => setIsOpen(false)}
          >
            Add List
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
