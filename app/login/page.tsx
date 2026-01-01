"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash, FaArrowRight } from "react-icons/fa";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.email || !formData.password) {
      toast.error("Please enter email and password");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      localStorage.setItem(
        "user_session",
        JSON.stringify({
          userId: data.user.userId,
          email: data.user.email,
          isLoggedIn: true,
        })
      );

      toast.success("Welcome back!");
      if (!data.user.role) {
        router.push("/onboarding");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F7EFE7]">
      {/* Left Side - Branding (Consistent with Signup) */}
      <div className="hidden lg:flex lg:w-5/12 bg-[#1B3A4B] flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#729BA3] rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#D1B18B] rounded-full blur-[100px] animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20">
              <span className="text-xl font-bold text-white">B</span>
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              BuzzerX.
            </span>
          </Link>
        </div>

        <div className="relative z-10 mb-20">
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Verify your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#729BA3] to-[#F7EFE7]">
              engineering DNA.
            </span>
          </h1>
          <p className="text-[#F7EFE7]/80 text-lg leading-relaxed max-w-sm">
            Stop relying on resumes. Build a verified skill graph based on your
            actual code.
          </p>
        </div>

        <div className="relative z-10 text-sm text-[#F7EFE7]/40">
          © 2026 BuzzerX Inc.
        </div>
      </div>

      {/* Right Side - Login Form (Enhanced) */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 bg-[#F7EFE7]">
        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl shadow-[#1B3A4B]/10 border border-[#1B3A4B]/5 animate-fade-in-up">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#1B3A4B] mb-2">
              Welcome Back
            </h2>
            <p className="text-[#2E5A74]">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-bold text-[#1B3A4B] hover:text-[#D1B18B] transition-colors underline decoration-2 decoration-[#D1B18B]/30 hover:decoration-[#D1B18B]"
              >
                Sign up for free
              </Link>
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2 group">
              <label className="text-sm font-bold text-[#1B3A4B] ml-1">
                Email Address
              </label>
              <input
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-5 py-4 rounded-xl bg-[#F7EFE7]/30 border-2 border-transparent focus:border-[#1B3A4B]/10 focus:bg-white focus:ring-4 focus:ring-[#1B3A4B]/5 outline-none transition-all font-medium text-[#1B3A4B]"
                placeholder="name@company.com"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2 group">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-[#1B3A4B] ml-1">
                  Password
                </label>
                <Link
                  href="#"
                  className="text-xs font-bold text-[#729BA3] hover:text-[#1B3A4B] transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl bg-[#F7EFE7]/30 border-2 border-transparent focus:border-[#1B3A4B]/10 focus:bg-white focus:ring-4 focus:ring-[#1B3A4B]/5 outline-none transition-all font-medium text-[#1B3A4B] pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1B3A4B] transition-colors p-2 hover:bg-gray-100 rounded-lg"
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
              className="w-full bg-[#1B3A4B] hover:bg-[#254b61] text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-70 flex justify-center items-center gap-2 group"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
