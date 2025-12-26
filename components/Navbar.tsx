"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaBars, FaXmark, FaBolt } from "react-icons/fa6";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "analyze", href: "/analyze" },
    { name: "roadmap", href: "/roadmap" },
    { name: "internships", href: "/match" },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <>
      {/* Floating Navbar Container */}
      <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <nav className={`
            w-full max-w-5xl bg-white/70 backdrop-blur-xl border border-white/50 
            shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 ease-in-out
            ${isOpen ? "rounded-3xl" : "rounded-full"}
        `}>
          <div className="px-6 py-3">
            <div className="flex items-center justify-between">
              
              {/* Logo - Lowercase is the vibe */}
              <Link
                href="/"
                className="flex items-center space-x-2 group"
              >
                <div className="bg-gradient-to-tr from-violet-500 to-fuchsia-500 text-white p-2 rounded-full shadow-lg group-hover:rotate-12 transition-transform duration-300">
                  <FaBolt className="w-4 h-4" />
                </div>
                <span className="text-xl font-bold tracking-tight text-gray-800 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-fuchsia-600 transition-all">
                  dev<span className="text-violet-500">path</span>
                </span>
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 text-gray-600 bg-gray-100/50 rounded-full hover:bg-violet-50 hover:text-violet-600 transition-all active:scale-95"
              >
                {isOpen ? <FaXmark className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
              </button>

              {/* Desktop Menu - The "Pills" */}
              <div className="hidden md:flex items-center space-x-1 bg-gray-100/50 p-1.5 rounded-full border border-gray-200/50">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ease-out ${
                      isActive(item.href)
                        ? "bg-white text-violet-600 shadow-sm scale-105"
                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="hidden md:flex items-center space-x-3">
                 <button className="text-sm font-semibold text-gray-600 hover:text-violet-600 transition-colors">
                   log in
                 </button>
                 <button className="relative group overflow-hidden rounded-full px-6 py-2.5 bg-gray-900 text-white shadow-lg shadow-violet-500/20 transition-all hover:shadow-violet-500/40 hover:-translate-y-0.5 active:scale-95">
                   <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-violet-600 to-fuchsia-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                   <span className="relative text-sm font-bold flex items-center gap-2">
                     lets go ✨
                   </span>
                 </button>
              </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] ${
                    isOpen ? "max-h-96 opacity-100 mt-4 pb-2" : "max-h-0 opacity-0"
                }`}
            >
                <div className="flex flex-col space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={`p-4 rounded-2xl text-center font-bold transition-all ${
                                isActive(item.href)
                                    ? "bg-violet-50 text-violet-600"
                                    : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                            }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                    <div className="pt-2 grid grid-cols-2 gap-3">
                         <button className="py-3 rounded-2xl font-bold bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors">
                             log in
                         </button>
                         <button className="py-3 rounded-2xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-200">
                             start ✨
                         </button>
                    </div>
                </div>
            </div>
          </div>
        </nav>
      </div>
      
      {/* Spacer so content doesn't hide behind the floating nav */}
      <div className="h-24"></div>
    </>
  );
}