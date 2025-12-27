"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();
  
  // State to capture form data
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    role: 'Junior Backend Developer', // Default value
    github: '',
  });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form reload
    
    // REDIRECT with the selected role as a parameter
    // encodeURIComponent handles spaces (e.g., "Data Scientist" -> "Data%20Scientist")
    router.push(`/analyze?role=${encodeURIComponent(formData.role)}`);
  };

  return (
    <div className="min-h-screen flex bg-[#F7EFE7]">
      {/* Left Side - Branding (Navy) */}
      <div className="hidden lg:flex lg:w-1/3 bg-[#1B3A4B] flex-col justify-center px-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
           <div className="absolute right-0 top-0 w-64 h-64 bg-[#729BA3] rounded-full filter blur-3xl translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute left-0 bottom-0 w-64 h-64 bg-[#D1B18B] rounded-full filter blur-3xl -translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="relative z-10">
          <Link href="/" className="text-2xl font-bold text-white mb-12 block">DevPath</Link>
          <h1 className="text-4xl font-bold text-white mb-6">Join the Team</h1>
          <p className="text-[#F7EFE7]/80 text-lg leading-relaxed">
            Start your journey as a Developer. Build scalable systems and solve complex problems with us.
          </p>
        </div>
      </div>

      {/* Right Side - Form (Cream) */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-[#F7EFE7]">
        <div className="w-full max-w-md">
          <div className="mb-8">
             <h2 className="text-3xl font-bold text-[#1B3A4B] mb-2">Create your account</h2>
             <p className="text-[#2E5A74]">Already have an account? <Link href="/login" className="text-[#729BA3] font-semibold hover:underline">Log in</Link></p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#1B3A4B]">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white border border-[#D1B18B]/30 focus:border-[#729BA3] focus:ring-2 focus:ring-[#729BA3]/20 outline-none transition-all text-[#1B3A4B]"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#1B3A4B]">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white border border-[#D1B18B]/30 focus:border-[#729BA3] focus:ring-2 focus:ring-[#729BA3]/20 outline-none transition-all text-[#1B3A4B]"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                 <label className="text-sm font-semibold text-[#1B3A4B]">Target Role</label>
                 <select 
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg bg-white border border-[#D1B18B]/30 outline-none text-[#1B3A4B]"
                 >
                   <option value="Junior Backend Developer">Junior Backend Developer</option>
                   <option value="Frontend Developer">Frontend Developer</option>
                   <option value="Data Scientist">Data Scientist</option>
                 </select>
               </div>
               <div className="space-y-2">
                 <label className="text-sm font-semibold text-[#1B3A4B]">GitHub Profile</label>
                 <input 
                   type="text" 
                   className="w-full px-4 py-3 rounded-lg bg-white border border-[#D1B18B]/30 outline-none text-[#1B3A4B]"
                   placeholder="github.com/..."
                 />
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-sm font-semibold text-[#1B3A4B]">Resume / CV</label>
               <div className="border-2 border-dashed border-[#D1B18B] rounded-lg p-8 text-center cursor-pointer hover:bg-[#D1B18B]/10 transition-colors bg-white/50">
                  <div className="w-10 h-10 bg-[#729BA3]/10 text-[#729BA3] rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                  </div>
                  <p className="text-[#1B3A4B] font-medium">Upload a file or drag and drop</p>
                  <p className="text-xs text-[#2E5A74]">PDF or DOC up to 10MB</p>
               </div>
            </div>

            <button type="submit" className="block w-full bg-[#1B3A4B] hover:bg-[#2E5A74] text-white text-center font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all transform active:scale-95 cursor-pointer">
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}