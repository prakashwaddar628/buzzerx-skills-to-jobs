"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Function to handle standard email login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      router.push('/analyze');
    }, 1000);
  };

  // Function to simulate Social Login (Google/GitHub)
  const handleSocialLogin = (provider: string) => {
    setLoading(true);
    // Simulate a quick redirect for social login
    setTimeout(() => {
      console.log(`Logged in with ${provider}`);
      router.push('/analyze');
    }, 800);
  };

  return (
    <div className="min-h-screen flex bg-[#F7EFE7]">
      {/* Left Side - Visual (Navy) */}
      <div className="hidden lg:flex lg:w-1/3 bg-[#1B3A4B] flex-col justify-center px-12 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
           <div className="absolute right-0 top-0 w-64 h-64 bg-[#729BA3] rounded-full filter blur-3xl translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute left-0 bottom-0 w-64 h-64 bg-[#D1B18B] rounded-full filter blur-3xl -translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="relative z-10">
          <Link href="/" className="text-2xl font-bold text-white mb-12 block">DevPath</Link>
          <h1 className="text-4xl font-bold text-white mb-6">Welcome Back</h1>
          <p className="text-[#F7EFE7]/80 text-lg leading-relaxed">
            Continue building your verified skill graph. Your dream job is waiting.
          </p>
        </div>
      </div>

      {/* Right Side - Login Form (Cream) */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-[#F7EFE7]">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-[#D1B18B]/20">
          <div className="mb-8 text-center">
             <h2 className="text-3xl font-bold text-[#1B3A4B] mb-2">Log in</h2>
             <p className="text-[#2E5A74]">New to DevPath? <Link href="/signup" className="text-[#729BA3] font-semibold hover:underline">Create an account</Link></p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#1B3A4B]">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full px-4 py-3 rounded-lg bg-[#F7EFE7]/50 border border-[#D1B18B]/30 focus:border-[#729BA3] focus:ring-2 focus:ring-[#729BA3]/20 outline-none transition-all text-[#1B3A4B]"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-[#1B3A4B]">Password</label>
                <Link href="#" className="text-xs text-[#729BA3] hover:underline">Forgot password?</Link>
              </div>
              <input 
                type="password" 
                required
                className="w-full px-4 py-3 rounded-lg bg-[#F7EFE7]/50 border border-[#D1B18B]/30 focus:border-[#729BA3] focus:ring-2 focus:ring-[#729BA3]/20 outline-none transition-all text-[#1B3A4B]"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="block w-full bg-[#1B3A4B] hover:bg-[#2E5A74] text-white text-center font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#D1B18B]/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-[#2E5A74]">Or continue with</span>
            </div>
          </div>

          {/* FIX: Buttons are now clickable, have hover states, and trigger a simulated login */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button 
              type="button"
              onClick={() => handleSocialLogin('GitHub')}
              className="flex items-center justify-center px-4 py-3 border border-[#D1B18B]/30 rounded-lg hover:bg-[#1B3A4B] hover:text-white hover:border-[#1B3A4B] transition-all text-[#1B3A4B] font-medium text-sm cursor-pointer shadow-sm active:scale-95"
            >
              <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                 <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </button>
            <button 
              type="button"
              onClick={() => handleSocialLogin('Google')}
              className="flex items-center justify-center px-4 py-3 border border-[#D1B18B]/30 rounded-lg hover:bg-[#1B3A4B] hover:text-white hover:border-[#1B3A4B] transition-all text-[#1B3A4B] font-medium text-sm cursor-pointer shadow-sm active:scale-95"
            >
              <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                 <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307c-1.813-1.693-4.187-3.04-8.213-3.04-6.64 0-12 5.36-12 12s5.36 12 12 12c3.467 0 6.373-1.12 8.467-3.293 2.147-2.147 2.813-5.387 2.813-8.04 0-.587-.067-1.147-.16-1.68h-10.613z" />
              </svg>
              Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}