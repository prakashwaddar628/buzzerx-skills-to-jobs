"use client";
import { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#F7EFE7]/90 backdrop-blur-md border-b border-[#2E5A74]/10 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Changed h-15 to h-20 for better touch targets and standard spacing */}
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex-shrink-0 flex items-center cursor-pointer group"
          >
            <span className="text-2xl font-bold text-[#1B3A4B] tracking-tight group-hover:text-[#729BA3] transition-colors">
              DevPath<span className="text-green-500">.</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {["How it works", "Students", "Employers"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-[#2E5A74] hover:text-[#729BA3] font-medium transition-colors relative group"
              >
                {item}
                {/* Hover Underline Animation */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#729BA3] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* Buttons Group */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/login"
              className="text-[#1B3A4B] font-semibold hover:text-[#729BA3] transition-colors"
            >
              Log in
            </Link>

            <Link
              href="/signup"
              className="bg-[#729BA3] hover:bg-[#2E5A74] text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-[#729BA3]/20 hover:scale-105 active:scale-95"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#1B3A4B] p-2 hover:bg-[#1B3A4B]/5 rounded-lg transition-colors"
              aria-label="Toggle mobile menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden absolute w-full bg-[#F7EFE7] border-b border-[#2E5A74]/10 overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 shadow-xl" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {["How it works", "Students", "Employers"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-[#2E5A74] font-medium hover:bg-[#1B3A4B]/5 hover:text-[#1B3A4B] rounded-lg transition-colors"
            >
              {item}
            </Link>
          ))}
          <div className="border-t border-[#1B3A4B]/10 my-2 pt-4 space-y-3">
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-[#1B3A4B] font-bold text-center hover:bg-[#1B3A4B]/5 rounded-lg"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-[#729BA3] hover:bg-[#2E5A74] text-white px-6 py-3 rounded-full font-bold shadow-md transition-all active:scale-95"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
