"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative flex items-center justify-between px-6 h-20 w-full text-white b-black/50 ">
      {/* Background Image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/images/bg-img.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* Black Transparent Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Bottom Navbar Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-[4px] gradient-bg"></div>

      {/* Left Section - Logo */}
      <div className="relative flex items-center z-10">
        <div className="relative p-2 w-20 h-20 rounded-full overflow-hidden ">
          <img
            src="/images/logo.png"
            alt="Logo"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center z-10 p-2 space-x-10">
        <button className="px-5 py-1 gradient-bg rounded-full hover:bg-white/30 transition">
          Home
        </button>

        <ul className="flex items-center gap-6">
          <li className="hover:text-amber-400 cursor-pointer">About</li>
          <li className="hover:text-amber-400 cursor-pointer">Services</li>
          <li className="hover:text-amber-400 cursor-pointer">Portfolio</li>
          <li className="hover:text-amber-400 cursor-pointer">Blog</li>
          <li className="hover:text-amber-400 cursor-pointer">Contact</li>
          <li className="hover:text-amber-400 cursor-pointer">Support</li>
        </ul>
      </div>

      {/* Right Section - Small Logos (Desktop) */}
      <div className="hidden md:flex items-center space-x-4 z-10">
  {[
    { src: "/images/nav-logo.png", alt: "Facebook" },
    { src: "/images/nav-2nd.png", alt: "Twitter" },
    { src: "/images/nav-3rd.png"  , alt: "Instagram"},
  ].map((logo, index) => (
    <div
      key={index}
      className="relative w-10 h-10 rounded-full p-[2px] gradient-bg"
    >
      <div className="w-full h-full rounded-full overflow-hidden bg-black">
        <img
          src={logo.src}
          alt={logo.alt}
          className="w-full h-full object-cover rounded-full"
        />
      </div>
    </div>
  ))}
</div>


      {/* Mobile Menu Button */}
      <div className="md:hidden z-20">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-black/90 z-10 flex flex-col items-center py-6 space-y-4 md:hidden">
          <button className="px-5 py-1 gradient-bg rounded-full hover:bg-white/30 transition">
            Home
          </button>
          <ul className="flex flex-col items-center gap-4">
            <li className="hover:text-amber-400 cursor-pointer">About</li>
            <li className="hover:text-amber-400 cursor-pointer">Services</li>
            <li className="hover:text-amber-400 cursor-pointer">Portfolio</li>
            <li className="hover:text-amber-400 cursor-pointer">Blog</li>
            <li className="hover:text-amber-400 cursor-pointer">Contact</li>
            <li className="hover:text-amber-400 cursor-pointer">Support</li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
