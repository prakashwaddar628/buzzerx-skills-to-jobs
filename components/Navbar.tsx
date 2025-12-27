"use client";
import React, { useState } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#F7EFE7]/90 backdrop-blur-md border-b border-[#2E5A74]/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center cursor-pointer group">
            <span className="text-2xl font-bold text-[#1B3A4B] tracking-tight group-hover:text-[#729BA3] transition-colors">
              DevPath
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#how-it-works" className="text-[#2E5A74] hover:text-[#729BA3] font-medium transition-colors">
              How it works
            </Link>
            <Link href="#students" className="text-[#2E5A74] hover:text-[#729BA3] font-medium transition-colors">
              Students
            </Link>
            <Link href="#employers" className="text-[#2E5A74] hover:text-[#729BA3] font-medium transition-colors">
              Employers
            </Link>
          </div>

          {/* Buttons Group */}
          <div className="hidden md:flex items-center space-x-6">
            {/* NEW LOGIN LINK */}
            <Link href="/login" className="text-[#1B3A4B] font-semibold hover:text-[#729BA3] transition-colors">
              Log in
            </Link>
            
            <Link href="/signup" className="bg-[#729BA3] hover:bg-[#2E5A74] text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-[#729BA3]/20 hover:scale-105 active:scale-95">
              Get Started
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#1B3A4B] p-2">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#F7EFE7] border-b border-[#2E5A74]/10 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="#how-it-works" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-[#2E5A74] font-medium hover:bg-[#1B3A4B]/5 rounded-md">
              How it works
            </Link>
            <Link href="#students" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-[#2E5A74] font-medium hover:bg-[#1B3A4B]/5 rounded-md">
              Students
            </Link>
            <Link href="#employers" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-[#2E5A74] font-medium hover:bg-[#1B3A4B]/5 rounded-md">
              Employers
            </Link>
            <div className="border-t border-[#1B3A4B]/10 my-2 pt-2">
              <Link href="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-[#1B3A4B] font-bold text-center">
                Log in
              </Link>
              <Link href="/signup" onClick={() => setIsOpen(false)} className="block w-full text-center mt-2 bg-[#729BA3] text-white px-6 py-3 rounded-full font-bold">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;