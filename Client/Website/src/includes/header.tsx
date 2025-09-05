import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import {
  FiPhone,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiX,
} from "react-icons/fi";
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  useGSAP(() => {
    const tl = gsap.timeline();

    // Topbar1
    tl.from("#topbar1", {
      x: -120,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scale: 0.95,
    })
      // Topbar2
      .from(
        "#topbar2",
        {
          x: 120,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scale: 0.95,
        },
        "-=0.7"
      ) // slight overlap for smoothness
      // Navbar with subtle bounce/scale
      .from(
        "#navbar",
        {
          y: -60,
          opacity: 0,
          duration: 1,
          ease: "back.out(1.5)", // bounce effect
          scale: 0.97,
        },
        "-=0.5"
      );
  });

  return (
    <>
      <div className="relative text-black font-sans flex flex-col ">
        <div className="w-full px-0 sm:max-w-7xl sm:mx-auto sm:px-6">
          {/* Top bar */}
          <div className="hidden md:flex justify-between items-center py-2 text-xs sm:text-sm">
            <span id="topbar1" className="font-semibold">
              <span className="text-black">🖋 Celebrating 10 Years: </span>
              <span className="text-blue-700">2014 – 2024</span>
            </span>

            <div id="topbar2" className="flex items-center gap-4">
              {/* Phone */}
              <div className="flex items-center gap-1 text-blue-700">
                <FiPhone className="text-blue-600 text-md" />
                <span className="text-black font-semibold text-md">
                  {" "}
                  Call us :234 567 7899
                </span>
              </div>

              {/* Divider */}
              <span className="hidden sm:block h-6 w-px bg-gray-300"></span>

              {/* Social Icons */}
              <div className="hidden sm:flex items-center gap-3 text-blue-700 text-md">
                <a href="#" className="hover:text-blue-900 transition">
                  <FiFacebook />
                </a>
                <a href="#" className="hover:text-blue-900 transition">
                  <FiLinkedin />
                </a>
                <a href="#" className="hover:text-blue-900 transition">
                  <FiInstagram />
                </a>
                <a href="#" className="hover:text-blue-900 transition">
                  X
                </a>
              </div>
            </div>
          </div>

          {/* Navbar */}
          <div
            id="navbar"
            className="bg-white/70 backdrop-blur-xl shadow-lg rounded-none md:rounded-2xl w-full px-0 sm:px-6 md:px-8 py-2 flex items-center justify-between border border-white/30 h-20 md:h-20"
          >
            {/* Logo */}
           <div className="flex-shrink-0 flex items-center h-20 md:h-24">
  <img
    src="public/logo/logo.png"
    alt="MedAccess Logo"
    className="h-16 sm:h-20 md:h-24 lg:h-28 xl:h-32 w-auto object-contain"
  />
</div>


            {/* Links (desktop) */}
            <nav className="hidden md:flex gap-8 lg:gap-10 text-base font-semibold">
              <a
                href="#"
                className="relative text-gray-700 px-3 py-1 transition duration-300 group"
              >
                <span className="relative z-10 group-hover:text-purple-700 text-xl">
                  Home
                </span>
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </a>

              <a
                href="#"
                className="relative text-gray-700 px-3 py-1 transition duration-300 group"
              >
                <span className="relative z-10 group-hover:text-purple-700 text-xl">
                  Service
                </span>
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </a>

              <a
                href="#"
                className="relative text-gray-700 px-3 py-1 transition duration-300 group"
              >
                <span className="relative z-10 group-hover:text-purple-700 text-xl">
                 Contact
                </span>
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </a>

              <a
                href="#"
                className="relative text-gray-700 px-3 py-1 transition duration-300 group"
              >
                <span className="relative z-10 group-hover:text-purple-700 text-xl">
                  About
                </span>
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </a>

           
            </nav>

{/* Contact (desktop only) */}
<button className="hidden md:flex cursor-pointer items-center relative bg-gradient-to-r from-red-600 to-blue-600 text-white font-medium px-8 py-3 rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg group">
  <span className="relative z-10 text-lg md:text-xl font-semibold">Contact Us</span>

  {/* Arrow with smooth hover movement */}
  <FaArrowRight className="ml-3 relative z-10 transition-transform duration-300 group-hover:translate-x-2" />

  {/* Subtle dark gradient overlay on hover */}
  <span className="absolute inset-0 bg-gradient-to-r from-red-700 to-blue-700 opacity-0 group-hover:opacity-25 transition duration-500 rounded-2xl"></span>
</button>





            {/* Modern Hamburger (mobile only) */}
            <button
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 relative z-50"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className={`block h-[2px] w-7 bg-purple-700 rounded-sm transition-transform duration-300 ease-in-out ${
                  menuOpen ? "rotate-45 translate-y-[6px]" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-7 bg-purple-700 rounded-sm my-1 transition-opacity duration-300 ease-in-out ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-[2px] w-7 bg-purple-700 rounded-sm transition-transform duration-300 ease-in-out ${
                  menuOpen ? "-rotate-45 -translate-y-[6px]" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Sidebar (mobile) */}
        <div
          className={`fixed top-0 left-0 h-full w-72 bg-white shadow-2xl transform transition-transform duration-300 z-50 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-6 border-b">
            <img
              src="public/logo/MedAccess Logo black.png"
              alt="MedAccess Logo"
              className="h-[120px] sm:h-[130px] md:h-[150px] w-auto object-contain"
            />

            <button
              onClick={() => setMenuOpen(false)}
              className="text-2xl text-purple-700"
              aria-label="Close menu"
            >
              <FiX />
            </button>
          </div>

          <nav className="flex flex-col gap-6 px-6 py-6 text-lg font-medium">
            <a
              href="#"
              className="text-gray-800 hover:text-purple-700 transition"
            >
              Home
            </a>
            <a
              href="#"
              className="text-gray-800 hover:text-purple-700 transition"
            >
              Pages
            </a>
            <a
              href="#"
              className="text-gray-800 hover:text-purple-700 transition"
            >
              Services
            </a>
            <a
              href="#"
              className="text-gray-800 hover:text-purple-700 transition"
            >
              Projects
            </a>
            <a
              href="#"
              className="text-gray-800 hover:text-purple-700 transition"
            >
              Blog
            </a>
          </nav>

          <div className="flex gap-5 px-6 text-2xl text-purple-600">
            <a href="#">
              <FiFacebook />
            </a>
            <a href="#">
              <FiLinkedin />
            </a>
            <a href="#">
              <FiInstagram />
            </a>
            <a href="#">X</a>
          </div>
        </div>

        {/* Overlay */}
        {menuOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={() => setMenuOpen(false)}
          />
        )}
      </div>
    </>
  );
};

export default Header;