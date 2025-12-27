"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaEye, FaEyeSlash, FaGithub } from "react-icons/fa";
import { toast } from "react-toastify";

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // State to capture form data
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "Junior Backend Developer",
    github: "",
  });

  const existingUsers = [
    {
      email: "admin@admin.com",
      name: "Admin User",
    },
    {
      email: "dev@dev.com",
      name: "Developer",
    },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const userExists = existingUsers.some(
        (u) => u.email.toLowerCase() === formData.email.toLowerCase()
      );

      if (userExists) {
        toast.error("An account with this email already exists.");
        setLoading(false);
        return;
      }

      const newUser = {
        name: formData.fullName,
        email: formData.email,
        role: formData.role,
        isLoggedIn: true,
        loginTime: new Date().toISOString(),
      };

      localStorage.setItem("user_session", JSON.stringify(newUser));

      toast.success("Account created successfully!");
      router.push(`/login`);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-[#F7EFE7] selection:bg-[#1B3A4B] selection:text-[#F7EFE7]">
      {/* Left Side - Branding (Navy) */}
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
            Join the <br />
            <span className="text-[#729BA3]">architects.</span>
          </h1>
          <p className="text-[#F7EFE7]/70 text-lg leading-relaxed max-w-md">
            Start your journey as a Developer. Build scalable systems, solve
            complex problems, and get verified.
          </p>
        </div>

        <div className="relative z-10 text-sm text-[#F7EFE7]/40">
          © 2025 DevPath Inc.
        </div>
      </div>

      {/* Right Side - Form (Cream) */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 bg-[#F7EFE7]">
        <div className="w-full max-w-lg">
          <div className="lg:hidden text-center mb-8">
            <Link href="/" className="text-3xl font-bold text-[#1B3A4B]">
              DevPath.
            </Link>
          </div>

          <div className="text-center lg:text-left mb-8">
            <h2 className="text-3xl font-bold text-[#1B3A4B]">
              Create an account
            </h2>
            <p className="mt-2 text-[#2E5A74]">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#1B3A4B] hover:text-[#729BA3] transition-colors hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            {/* Name & Email Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1B3A4B]">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#D1B18B]/40 focus:border-[#1B3A4B] focus:ring-1 focus:ring-[#1B3A4B] outline-none transition-all text-[#1B3A4B]"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1B3A4B]">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#D1B18B]/40 focus:border-[#1B3A4B] focus:ring-1 focus:ring-[#1B3A4B] outline-none transition-all text-[#1B3A4B]"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1B3A4B]">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#D1B18B]/40 focus:border-[#1B3A4B] focus:ring-1 focus:ring-[#1B3A4B] outline-none transition-all text-[#1B3A4B] pr-10"
                  placeholder="Create a password"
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

            {/* Role & Github Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1B3A4B]">
                  Target Role
                </label>
                <div className="relative">
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#D1B18B]/40 outline-none focus:border-[#1B3A4B] focus:ring-1 focus:ring-[#1B3A4B] text-[#1B3A4B] appearance-none"
                  >
                    <option value="Junior Backend Developer">
                      Junior Backend Developer
                    </option>
                    <option value="Frontend Developer">
                      Frontend Developer
                    </option>
                    <option value="Data Scientist">Data Scientist</option>
                    <option value="DevOps Engineer">DevOps Engineer</option>
                  </select>
                  {/* Custom Arrow Icon */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#1B3A4B]">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      ></path>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1B3A4B]">
                  GitHub Profile
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="github"
                    value={formData.github}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#D1B18B]/40 focus:border-[#1B3A4B] focus:ring-1 focus:ring-[#1B3A4B] outline-none transition-all text-[#1B3A4B]"
                    placeholder="github.com/..."
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1B3A4B]/40">
                    <FaGithub size={18} />
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Upload (Visual Only) */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1B3A4B]">
                Resume / CV (Optional)
              </label>
              <div className="border-2 border-dashed border-[#D1B18B]/50 rounded-xl p-6 text-center cursor-pointer hover:bg-[#1B3A4B]/5 hover:border-[#1B3A4B]/30 transition-all bg-white/50 group">
                <div className="w-10 h-10 bg-[#1B3A4B]/10 text-[#1B3A4B] rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <p className="text-[#1B3A4B] font-medium text-sm">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-[#2E5A74]/70 mt-1">
                  PDF or DOC up to 10MB
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="block w-full bg-[#1B3A4B] hover:bg-[#254b61] text-white text-center font-bold py-3.5 rounded-xl shadow-lg shadow-[#1B3A4B]/20 hover:shadow-xl transition-all transform active:scale-[0.98] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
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
                  Creating Account...
                </span>
              ) : (
                "Create Account"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
