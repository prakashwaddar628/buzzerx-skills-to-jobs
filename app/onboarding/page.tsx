"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { FaGithub, FaCloudUploadAlt } from "react-icons/fa";

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [resume, setResume] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!resume) {
      toast.error("Please upload a resume");
      return;
    }
    
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Update failed");

      toast.success("Profile Setup Complete!");
      router.push("/dashboard");
    } catch (err) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7EFE7] flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white p-8 rounded-2xl shadow-xl border border-[#1B3A4B]/10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1B3A4B]">Welcome Aboard!</h1>
          <p className="text-[#2E5A74]">Let&apos;s verify your skills to personalize your path.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Role Selection */}
          <div>
            <label className="block text-sm font-bold text-[#1B3A4B] mb-2">Target Job Role</label>
            <select name="role" className="w-full p-3 rounded-xl border border-[#D1B18B]/50 bg-white text-[#1B3A4B]" required>
              <option value="Junior Backend Developer">Junior Backend Developer</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Data Scientist">Data Scientist</option>
              <option value="DevOps Engineer">DevOps Engineer</option>
            </select>
          </div>

          {/* GitHub Input */}
          <div>
            <label className="block text-sm font-bold text-[#1B3A4B] mb-2">GitHub Profile</label>
            <div className="relative">
              <input 
                name="github" 
                type="url" 
                placeholder="https://github.com/yourname" 
                className="w-full p-3 pl-10 rounded-xl border border-[#D1B18B]/50 outline-none focus:border-[#1B3A4B]" 
              />
              <FaGithub className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {/* Resume Upload */}
          <div>
            <label className="block text-sm font-bold text-[#1B3A4B] mb-2">Upload Resume (PDF)</label>
            <label className="border-2 border-dashed border-[#D1B18B] rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-[#F7EFE7]/50 transition-colors">
              <input 
                name="resume" 
                type="file" 
                accept="application/pdf" 
                hidden 
                onChange={(e) => setResume(e.target.files?.[0] || null)} 
              />
              <FaCloudUploadAlt className="text-4xl text-[#1B3A4B] mb-2" />
              <span className="text-[#1B3A4B] font-medium text-center">
                {resume ? resume.name : "Click to upload PDF"}
              </span>
            </label>
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-[#1B3A4B] text-white py-4 rounded-xl font-bold hover:bg-[#2E5A74] transition-all disabled:opacity-70"
          >
            {loading ? "Setting up Profile..." : "Complete Setup & Go to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}