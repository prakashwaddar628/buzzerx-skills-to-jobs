import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#F7EFE7]/90 backdrop-blur-md border-b border-[#2E5A74]/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <span className="text-2xl font-bold text-[#1B3A4B] tracking-tight hover:text-[#729BA3] transition-colors">
              DevPath
            </span>
          </div>

          {/* Desktop Menu - IDs must match sections */}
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

          {/* CTA Button */}
          <div className="hidden md:flex">
            <button className="bg-[#729BA3] hover:bg-[#2E5A74] text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-[#729BA3]/20 hover:scale-105 active:scale-95">
              Get Started
            </button>
          </div>
          
          {/* Mobile menu icon */}
          <div className="md:hidden flex items-center">
            <button className="text-[#1B3A4B]">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;