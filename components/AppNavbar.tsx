"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "react-toastify";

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

    window.addEventListener("storage", loadUser);
    return () => window.removeEventListener("storage", loadUser);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("user_session");
    setUser(null);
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
          <div className="w-10 h-10 bg-[#1B3A4B] rounded-xl flex items-center justify-center text-white font-bold">
            D
          </div>
          <span className="text-xl font-bold text-[#1B3A4B]">
            DevPath
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3 bg-white/50 px-3 py-1 rounded-full">
              <div className="w-8 h-8 rounded-full bg-[#1B3A4B] text-white flex items-center justify-center font-bold">
                {getInitial(user.email)}
              </div>
              <span className="text-sm font-semibold text-[#1B3A4B]">
                {user.email}
              </span>
              <button
                onClick={handleLogout}
                className="bg-[#D1B18B] px-4 py-2 rounded-full text-xs font-bold"
              >
                Log Out
              </button>
            </div>
          ) : (
            <>
              <Link href="/login" className="font-semibold text-[#1B3A4B]">
                Log in
              </Link>
              <Link
                href="/signup"
                className="bg-[#1B3A4B] text-white px-5 py-2.5 rounded-xl font-semibold"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden"
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#F7EFE7] border-t px-4 py-4 space-y-3">
          {user ? (
            <>
              <p className="text-sm font-bold">{user.email}</p>
              <button
                onClick={handleLogout}
                className="w-full bg-[#D1B18B] py-3 rounded-xl font-bold"
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="block py-2">
                Log in
              </Link>
              <Link
                href="/signup"
                className="block bg-[#1B3A4B] text-white py-2 rounded-xl text-center"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default AppNavbar;
