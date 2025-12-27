"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaEye, FaEyeSlash, FaGithub, FaGoogle } from "react-icons/fa";
import { toast } from "react-toastify";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // State for form inputs
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Dummy users database
  const users = [
    {
      email: "admin@admin.com",
      password: "Admin@123",
      name: "Admin User",
    },
    {
      email: "dev@dev.com",
      password: "Dev@123",
      name: "Developer",
    },
  ];

  // Handle Input Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // Function to handle standard email login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate Network Delay
    setTimeout(() => {
      // Check if user exists
      const foundUser = users.find(
        (u) => u.email === formData.email && u.password === formData.password
      );

      if (foundUser) {
        localStorage.setItem(
          "user_session",
          JSON.stringify({
            email: foundUser.email,
            name: foundUser.name,
            isLoggedIn: true,
            loginTime: new Date().toISOString(),
          })
        );

        toast.success(`Welcome back, ${foundUser.name}!`);
        router.push("/");
      } else {
        toast.error("Invalid email or password. Please try again.");
        setLoading(false);
      }
    }, 1500);
  };

  // Function to simulate Social Login
  const handleSocialLogin = (provider: string) => {
    setLoading(true);

    // Future integration: Firebase/NextAuth logic goes here

    setTimeout(() => {
      // Simulating a successful social login
      const mockSocialUser = {
        email: `user@${provider.toLowerCase()}.com`,
        name: `${provider} User`,
        isLoggedIn: true,
        provider: provider,
      };

      localStorage.setItem("user_session", JSON.stringify(mockSocialUser));
      toast.success(`Successfully logged in with ${provider}`);
      router.push("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-[#F7EFE7] selection:bg-[#1B3A4B] selection:text-[#F7EFE7]">
      {/* Left Side - Visual (Navy Brand Side) */}
      <div className="hidden lg:flex lg:w-5/12 bg-[#1B3A4B] flex-col justify-between p-12 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-[#729BA3] rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-[#D1B18B] rounded-full blur-[100px] animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10">
          <Link
            href="/"
            className="text-2xl font-bold text-white tracking-tight"
          >
            DevPath<span className="text-green-500">.</span>
          </Link>
        </div>

        <div className="relative z-10 mb-20">
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Verify your <br />
            <span className="text-[#729BA3]">engineering DNA.</span>
          </h1>
          <p className="text-[#F7EFE7]/70 text-lg leading-relaxed max-w-md">
            Stop relying on resumes. Build a verified skill graph based on your
            actual code, projects, and impact.
          </p>
        </div>

        <div className="relative z-10 text-sm text-[#F7EFE7]/40">
          © 2025 DevPath Inc.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 bg-[#F7EFE7]">
        <div className="w-full max-w-md space-y-8">
          <div className="lg:hidden text-center mb-8">
            <Link href="/" className="text-3xl font-bold text-[#1B3A4B]">
              DevPath.
            </Link>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-[#1B3A4B]">Welcome back</h2>
            <p className="mt-2 text-[#2E5A74]">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-[#1B3A4B] hover:text-[#729BA3] transition-colors hover:underline"
              >
                Sign up for free
              </Link>
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6 mt-8">
            {/* Email Field */}
            <div className="space-y-2">
              <label
                className="text-sm font-medium text-[#1B3A4B]"
                htmlFor="email"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#D1B18B]/40 focus:border-[#1B3A4B] focus:ring-1 focus:ring-[#1B3A4B] outline-none transition-all text-[#1B3A4B] placeholder:text-[#1B3A4B]/30"
                placeholder="name@company.com"
              />
            </div>

            {/* Password Field with Toggle */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label
                  className="text-sm font-medium text-[#1B3A4B]"
                  htmlFor="password"
                >
                  Password
                </label>
                <Link
                  href="#"
                  className="text-xs font-medium text-[#729BA3] hover:text-[#1B3A4B] transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#D1B18B]/40 focus:border-[#1B3A4B] focus:ring-1 focus:ring-[#1B3A4B] outline-none transition-all text-[#1B3A4B] placeholder:text-[#1B3A4B]/30 pr-10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1B3A4B]/40 hover:text-[#1B3A4B] transition-colors p-1"
                >
                  {showPassword ? (
                    <FaEyeSlash size={18} />
                  ) : (
                    <FaEye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1B3A4B] hover:bg-[#254b61] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-[#1B3A4B]/20 hover:shadow-xl transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Signing in...
                </span>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#D1B18B]/30"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#F7EFE7] text-[#1B3A4B]/60 font-medium">
                Or continue with
              </span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => handleSocialLogin("GitHub")}
              className="flex items-center justify-center gap-2 px-4 py-3 border border-[#D1B18B]/40 rounded-xl bg-white hover:bg-[#F7EFE7] hover:border-[#1B3A4B] transition-all text-[#1B3A4B] font-semibold text-sm shadow-sm hover:shadow active:scale-[0.98]"
            >
              <FaGithub size={20} />
              GitHub
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin("Google")}
              className="flex items-center justify-center gap-2 px-4 py-3 border border-[#D1B18B]/40 rounded-xl bg-white hover:bg-[#F7EFE7] hover:border-[#1B3A4B] transition-all text-[#1B3A4B] font-semibold text-sm shadow-sm hover:shadow active:scale-[0.98]"
            >
              <FaGoogle size={20} />
              Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
