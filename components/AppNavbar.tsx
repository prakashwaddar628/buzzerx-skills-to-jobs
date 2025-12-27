"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "react-toastify";

interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

const AppNavbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);

  // Sync User Data on Mount and Path Change
  useEffect(() => {
    setMounted(true);
    const checkUser = () => {
      const storedUser = localStorage.getItem("user_session");
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (e) {
          console.error("Failed to parse user session", e);
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    checkUser();

    const handleStorageChange = () => checkUser();
    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, [pathname]);

  const handleLogout = () => {
    toast.success("Logged out successfully!");

    localStorage.removeItem("user_session");

    setUser(null);

    setTimeout(() => {
      router.push("/login");
    }, 1000);
  };

  const getUserInitial = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : "D";
  };

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 w-full z-50 bg-[#F7EFE7]/80 backdrop-blur-xl border-b border-[#1B3A4B]/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-[#1B3A4B] rounded-xl flex items-center justify-center text-[#F7EFE7] font-bold text-lg shadow-lg shadow-[#1B3A4B]/20 transition-transform group-hover:scale-105 group-hover:rotate-3">
              D
            </div>
            <span className="text-xl font-bold text-[#1B3A4B] tracking-tight group-hover:text-[#729BA3] transition-colors">
              DevPath
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="hidden md:flex items-center gap-3 bg-white/40 pl-2 pr-1 py-1 rounded-full border border-[#1B3A4B]/5 animate-fade-in">
                {/* Avatar Circle */}
                <div className="w-8 h-8 rounded-full bg-[#1B3A4B] text-[#F7EFE7] flex items-center justify-center font-bold text-sm shadow-sm">
                  {getUserInitial(user.name)}
                </div>

                <span className="text-sm font-semibold text-[#1B3A4B] mr-2">
                  {user.name.split(" ")[0]}
                </span>

                <button
                  onClick={handleLogout}
                  className="bg-[#D1B18B] hover:bg-[#1B3A4B] text-[#1B3A4B] hover:text-[#F7EFE7] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all shadow-sm active:scale-95"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-4">
                <Link
                  href="/login"
                  className="text-[#1B3A4B] font-semibold hover:text-[#729BA3] transition-colors text-sm"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="bg-[#1B3A4B] hover:bg-[#254b61] text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-[#1B3A4B]/10 hover:shadow-xl hover:-translate-y-0.5"
                >
                  Get Started
                </Link>
              </div>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#1B3A4B] rounded-lg hover:bg-[#1B3A4B]/5 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden absolute w-full bg-[#F7EFE7] border-b border-[#1B3A4B]/10 transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen
            ? "max-h-96 opacity-100 shadow-xl"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {/* Mobile Actions */}
          <div className="pt-4 mt-2 border-t border-[#1B3A4B]/10">
            {user ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 px-2">
                  <div className="w-10 h-10 rounded-full bg-[#1B3A4B] text-[#F7EFE7] flex items-center justify-center font-bold text-lg">
                    {getUserInitial(user.name)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-[#1B3A4B]">
                      {user.name}
                    </span>
                    <span className="text-xs text-[#1B3A4B]/60">
                      {user.email}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-center bg-[#D1B18B] text-[#1B3A4B] font-bold py-3 rounded-xl uppercase tracking-wider text-sm"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center py-3 font-semibold text-[#1B3A4B] bg-[#1B3A4B]/5 rounded-xl"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center py-3 font-bold text-white bg-[#1B3A4B] rounded-xl shadow-md"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AppNavbar;
