"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const AppNavbar = () => {
  const pathname = usePathname();

  const navItems = [
    { name: 'Analyze', href: '/analyze' },
    { name: 'Roadmap', href: '/roadmap' },
    { name: 'Internships', href: '/match' },
  ];

  return (
    <nav className="sticky top-0 w-full z-50 bg-[#F7EFE7]/90 backdrop-blur-md border-b border-[#1B3A4B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
             <div className="w-8 h-8 bg-[#1B3A4B] rounded-lg flex items-center justify-center text-white font-bold">D</div>
             <span className="text-xl font-bold text-[#1B3A4B] tracking-tight">DevPath</span>
          </Link>

          {/* Centered Navigation Pills */}
          <div className="hidden md:flex items-center space-x-1 bg-white/50 p-1 rounded-full border border-[#1B3A4B]/5">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.name}
                  href={item.href}
                  className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all ${
                    isActive 
                      ? 'bg-[#1B3A4B] text-white shadow-md' 
                      : 'text-[#2E5A74] hover:bg-[#1B3A4B]/10'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* User Profile / Logout */}
          <div className="flex items-center gap-4">
             <span className="text-sm font-medium text-[#1B3A4B]">hey, developer</span>
             <Link href="/" className="bg-[#D1B18B] hover:bg-[#1B3A4B] hover:text-white text-[#1B3A4B] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors">
               Log Out
             </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AppNavbar;