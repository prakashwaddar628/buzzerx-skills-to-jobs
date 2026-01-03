"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash, FaArrowRight, FaCheckCircle } from "react-icons/fa";

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.password) {
      toast.error("Please fill all required fields");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Signup failed");
      }

      toast.success("Account created successfully!");
      
      setTimeout(() => {
        router.push("/onboarding");
      }, 1000);

    } catch (err) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex bg-[#F7EFE7]">
      
      {/* Left Side - Branding  */}
      <div className="hidden lg:flex lg:w-5/12 bg-[#1B3A4B] flex-col justify-between p-12 relative overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#729BA3] rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#D1B18B] rounded-full blur-[100px] animate-pulse delay-1000"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 animate-fade-in-down">
          <Link href="/" className="flex items-center gap-3">
             <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20">
                <span className="text-xl font-bold text-white">B</span>
             </div>
             <span className="text-2xl font-bold text-white tracking-tight">BuzzerX.</span>
          </Link>
        </div>

        <div className="relative z-10 mb-20 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Join the elite <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D1B18B] to-[#F7EFE7]">architects.</span>
          </h1>
          <p className="text-[#F7EFE7]/80 text-lg leading-relaxed max-w-sm">
            Stop guessing your career path. Let AI analyze your gaps and build your roadmap today.
          </p>

          <div className="mt-8 flex gap-3">
             <div className="flex -space-x-3">
                {[1,2,3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#1B3A4B] bg-gray-300"></div>
                ))}
             </div>
             <div className="flex flex-col justify-center">
                <p className="text-white text-sm font-bold">10k+ Developers</p>
                <p className="text-white/60 text-xs">Joined this month</p>
             </div>
          </div>
        </div>

        <div className="relative z-10 flex justify-between items-center text-sm text-[#F7EFE7]/40">
          <span>© 2026 BuzzerX Inc.</span>
          <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 bg-[#F7EFE7] relative">
         {/* Mobile Header */}
         <div className="lg:hidden absolute top-6 left-6">
            <Link href="/" className="text-2xl font-bold text-[#1B3A4B]">BuzzerX.</Link>
         </div>

        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl shadow-[#1B3A4B]/10 border border-[#1B3A4B]/5 animate-fade-in-up">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#1B3A4B] mb-2">Create Account</h2>
            <p className="text-[#2E5A74]">
              Already have an account? <Link href="/login" className="font-bold text-[#1B3A4B] hover:text-[#D1B18B] transition-colors underline decoration-2 decoration-[#D1B18B]/30 hover:decoration-[#D1B18B]">Log in</Link>
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-6">
            
            {/* Full Name */}
            <div className="space-y-2 group">
              <label className="text-sm font-bold text-[#1B3A4B] ml-1 group-focus-within:text-[#D1B18B] transition-colors">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-5 py-4 rounded-xl bg-[#F7EFE7]/30 border-2 border-transparent focus:border-[#1B3A4B]/10 focus:bg-white focus:ring-4 focus:ring-[#1B3A4B]/5 outline-none transition-all font-medium text-[#1B3A4B] placeholder:text-gray-400"
                placeholder="e.g. Alex Chen"
              />
            </div>
            
            {/* Email */}
            <div className="space-y-2 group">
              <label className="text-sm font-bold text-[#1B3A4B] ml-1 group-focus-within:text-[#D1B18B] transition-colors">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-5 py-4 rounded-xl bg-[#F7EFE7]/30 border-2 border-transparent focus:border-[#1B3A4B]/10 focus:bg-white focus:ring-4 focus:ring-[#1B3A4B]/5 outline-none transition-all font-medium text-[#1B3A4B] placeholder:text-gray-400"
                placeholder="name@example.com"
              />
            </div>

            {/* Password */}
            <div className="space-y-2 group">
              <label className="text-sm font-bold text-[#1B3A4B] ml-1 group-focus-within:text-[#D1B18B] transition-colors">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl bg-[#F7EFE7]/30 border-2 border-transparent focus:border-[#1B3A4B]/10 focus:bg-white focus:ring-4 focus:ring-[#1B3A4B]/5 outline-none transition-all font-medium text-[#1B3A4B] placeholder:text-gray-400 pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1B3A4B] transition-colors p-2 hover:bg-gray-100 rounded-lg"
                >
                  {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1B3A4B] hover:bg-[#254b61] text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none mt-4 flex justify-center items-center gap-2 group"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Creating Profile...</span>
                </>
              ) : (
                <>
                  <span>Start Your Journey</span>
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Social Proof Footer */}
          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
             <p className="text-xs text-gray-400 flex items-center justify-center gap-2">
                <FaCheckCircle className="text-green-500" />
                No credit card required
                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                <FaCheckCircle className="text-green-500" />
                Free AI Analysis
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}