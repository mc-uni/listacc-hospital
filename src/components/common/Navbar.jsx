// src/components/common/Navbar.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {HomeIcon, XMarkIcon, ListBulletIcon } from "@heroicons/react/24/outline";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="text-xl font-bold text-primary">
            HealthCare
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-primary transition">Home</Link>
            <Link to="/about" className="hover:text-primary transition">About</Link>
            <Link to="/services" className="hover:text-primary transition">Services</Link>
            <Link to="/doctors" className="hover:text-primary transition">Doctors</Link>
            <Link to="/appointment" className="hover:text-primary transition">Appointment</Link>
            <Link to="/contact" className="hover:text-primary transition">Contact</Link>
            <Link to="/login" className="hover:text-primary transition">Login</Link>
          </nav>

          {/* Desktop CTA */}
          <Link
            to="/appointment"
            className="hidden md:inline-block bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Book Now
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-700 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <XMarkIcon className="w-6 h-6" /> : <ListBulletIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <nav className="flex flex-col space-y-2 p-4">
            <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/services" onClick={() => setIsOpen(false)}>Services</Link>
            <Link to="/doctors" onClick={() => setIsOpen(false)}>Doctors</Link>
            <Link to="/appointment" onClick={() => setIsOpen(false)}>Appointment</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
            <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
            <Link
              to="/appointment"
              onClick={() => setIsOpen(false)}
              className="mt-2 bg-primary text-white px-4 py-2 rounded-lg text-center"
            >
              Book Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;