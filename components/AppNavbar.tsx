"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "react-toastify";
import { FaUserCircle } from "react-icons/fa"; // Make sure to install react-icons if needed

interface UserSession {
  userId: string;
  email: string;
  isLoggedIn: boolean;
}

const AppNavbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<UserSession | null>(null);
  const [mounted, setMounted] = useState(false);

  // Sync session from localStorage
  useEffect(() => {
    setMounted(true);

    const loadUser = () => {
      const stored = localStorage.getItem("user_session");
      if (!stored) {
        setUser(null);
        return;
      }

      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("user_session");
        setUser(null);
      }
    };

    loadUser();

    // Listen for storage events (login/logout across tabs)
    window.addEventListener("storage", loadUser);
    return () => window.removeEventListener("storage", loadUser);
  }, [pathname]);

  const handleLogout = async () => {
    // 1. Clear Local Storage (Client UI)
    localStorage.removeItem("user_session");
    setUser(null);

    // 2. Clear Cookie (Server Side) - Optional but good practice
    // You can create a simple API route /api/logout to clear the cookie if needed
    // await fetch("/api/logout"); 

    toast.success("Logged out successfully");
    router.push("/login");
  };

  const getInitial = (email: string) =>
    email ? email.charAt(0).toUpperCase() : "U";

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 bg-[#F7EFE7]/80 backdrop-blur-xl border-b border-[#1B3A4B]/5">
      <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#1B3A4B] rounded-xl flex items-center justify-center text-white font-bold shadow-md">
            B
          </div>
          <span className="text-xl font-bold text-[#1B3A4B]">
            BuzzerX
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {user ? (
            <>
              {/* --- NEW: Navigation Links --- */}
              <div className="flex items-center gap-6 mr-4">
                <Link href="/analyze" className={`font-medium hover:text-[#1B3A4B] transition-colors ${pathname === '/analyze' ? 'text-[#1B3A4B] font-bold' : 'text-[#2E5A74]'}`}>
                  Analyze
                </Link>
                <Link href="/roadmap" className={`font-medium hover:text-[#1B3A4B] transition-colors ${pathname === '/roadmap' ? 'text-[#1B3A4B] font-bold' : 'text-[#2E5A74]'}`}>
                  Roadmap
                </Link>
                <Link href="/match" className={`font-medium hover:text-[#1B3A4B] transition-colors ${pathname === '/match' ? 'text-[#1B3A4B] font-bold' : 'text-[#2E5A74]'}`}>
                  Find Jobs
                </Link>
              </div>

              {/* User Profile & Dashboard Button */}
              <div className="flex items-center gap-3 pl-6 border-l border-[#1B3A4B]/10">
                <Link 
                  href="/dashboard"
                  className="bg-[#1B3A4B] text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-[#2E5A74] transition-colors shadow-lg shadow-[#1B3A4B]/20"
                >
                  Dashboard
                </Link>
                
                <div className="relative group cursor-pointer">
                  <div className="w-9 h-9 rounded-full bg-[#D1B18B] text-[#1B3A4B] flex items-center justify-center font-bold border-2 border-white shadow-sm">
                    {getInitial(user.email)}
                  </div>
                  {/* Simple Dropdown for Logout */}
                  <div className="absolute right-0 top-full mt-2 w-32 bg-white rounded-lg shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      Log Out
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            // Signed Out State
            <div className="flex items-center gap-4">
              <Link href="/login" className="font-semibold text-[#1B3A4B] hover:opacity-70">
                Log in
              </Link>
              <Link
                href="/signup"
                className="bg-[#1B3A4B] text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[#2E5A74] transition-all shadow-lg shadow-[#1B3A4B]/20"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-[#1B3A4B] text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#F7EFE7] border-t border-[#1B3A4B]/10 px-4 py-6 space-y-4 shadow-xl">
          {user ? (
            <>
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#1B3A4B]/10">
                <div className="w-10 h-10 rounded-full bg-[#1B3A4B] text-white flex items-center justify-center font-bold">
                    {getInitial(user.email)}
                </div>
                <div>
                  <p className="font-bold text-[#1B3A4B]">{user.email}</p>
                  <p className="text-xs text-[#2E5A74]">Logged In</p>
                </div>
              </div>

              <Link href="/dashboard" className="block text-[#1B3A4B] font-bold py-2">Dashboard</Link>
              <Link href="/analyze" className="block text-[#2E5A74] font-medium py-2">Analyze Resume</Link>
              <Link href="/roadmap" className="block text-[#2E5A74] font-medium py-2">My Roadmap</Link>
              <Link href="/match" className="block text-[#2E5A74] font-medium py-2">Find Jobs</Link>
              
              <button
                onClick={handleLogout}
                className="w-full mt-4 bg-[#D1B18B] text-[#1B3A4B] py-3 rounded-xl font-bold hover:bg-white transition-colors"
              >
                Log Out
              </button>
            </>
          ) : (
            <div className="flex flex-col gap-3">
              <Link href="/login" className="block text-center py-3 font-bold text-[#1B3A4B]">
                Log in
              </Link>
              <Link
                href="/signup"
                className="block bg-[#1B3A4B] text-white py-3 rounded-xl text-center font-bold"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default AppNavbar;