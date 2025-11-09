import React, { useState } from "react";
import Logo from "../assets/svg/Logo.svg";
import sunIcon from "../assets/svg/Sun.svg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-gray-900 text-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        <div className="hidden md:flex items-center justify-between py-4">

          <div className="flex items-center space-x-12">
            <a href="/" className="flex items-center space-x-2 cursor-pointer">
              <img
                src={Logo}
                alt="Car Rental Logo"
                className="h-10 w-auto object-contain"
              />
            </a>

            <nav className="flex space-x-8">
              <a
                href="#"
                className="hover:text-green-300 transition-all duration-300 cursor-pointer relative group"
              >
                Categories
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
              </a>

              <button className="flex items-center hover:text-green-300 transition-all duration-300 cursor-pointer">
                About Us
                <svg
                  className="ml-1 w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              <button className="flex items-center hover:text-green-300 transition-all duration-300 cursor-pointer">
                Help center
                <svg
                  className="ml-1 w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </nav>
          </div>

          <div className="flex items-center space-x-6">
            <a
              href="tel:+18554200000"
              className="hover:text-green-300 transition-all duration-300 cursor-pointer relative group"
            >
              +1 855 420 0000
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
            </a>

            <button className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors cursor-pointer">
              <img
                src={sunIcon}
                alt="Sun icon"
                className="w-5 h-5 object-contain"
              />
            </button>

            <button className="px-5 py-2 bg-green-600 hover:bg-green-700 rounded-full font-medium transition-colors cursor-pointer">
              Login →
            </button>
          </div>
        </div>

        <div className="md:hidden flex justify-between items-center py-4">
          <a href="/" className="flex items-center space-x-2 cursor-pointer">
            <img
              src={Logo}
              alt="Car Rental Logo"
              className="h-9 w-auto object-contain"
            />
          </a>
          <button onClick={toggleMenu} className="text-white focus:outline-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`fixed top-0 left-0 h-full w-[70%] bg-gray-900 z-50 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col p-6 pt-16 space-y-6">
          <a
            href="/"
            className="pb-4 border-b border-gray-700"
            onClick={() => setIsMenuOpen(false)}
          >
            <img
              src={Logo}
              alt="Car Rental Logo"
              className="h-10 w-auto object-contain"
            />
          </a>

          <a
            href="#"
            className="hover:text-green-300 transition-all duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            Categories
          </a>

          <button
            className="hover:text-green-300 transition-all duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            About Us
          </button>

          <button
            className="hover:text-green-300 transition-all duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            Help center
          </button>

          <a
            href="tel:+18554200000"
            className="hover:text-green-300 transition-all duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            +1 855 420 0000
          </a>

          <button
            className="mt-6 px-5 py-2 bg-green-600 hover:bg-green-700 rounded-full font-medium transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Login →
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
    </header>
  );
};

export default Header;
