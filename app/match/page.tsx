"use client";

import { useState } from "react";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/landing/Footer";
import { toast } from "react-toastify";
import { FaBriefcase, FaMagic, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

// Updated Interface to match Backend Response
interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  location?: string;
  
  // New fields from backend
  requiredSkills: string[];
  matchedSkills: string[];
  missingSkills: string[];
  skillMatchPercentage: number;
  finalScore: number;
}

export default function MatchPage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [results, setResults] = useState<Job[]>([]);

  const getAvatarColor = (name: string) => {
    const colors = ["#1B3A4B", "#729BA3", "#D1B18B", "#E76F51", "#264653"];
    return colors[name.length % colors.length];
  };

  async function handleMatch() {
    if (!text.trim()) {
      toast.warning("Please enter some text or skills first.");
      return;
    }

    setLoading(true);
    setSkills([]);
    setResults([]);

    try {
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch matches");
      }

      // Backend now does the heavy lifting
      setSkills(data.extractedSkills || []);
      
      const jobs = data.results || [];
      
      if (jobs.length === 0) {
        toast.info("No matches found. Try adding more details.");
      } else {
        toast.success(`Found ${jobs.length} opportunities!`);
        setResults(jobs);
      }

    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred";
      toast.error(msg);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7EFE7] flex flex-col">
      <AppNavbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-12">
        {/* --- Header Section --- */}
        <div className="text-center mb-10 animate-fade-in-up">
          <span className="bg-[#1B3A4B]/5 text-[#1B3A4B] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-[#1B3A4B]/10">
            AI-Powered Discovery
          </span>
          <h1 className="text-4xl font-bold text-[#1B3A4B] mt-4 mb-3">
            Find Your Next Opportunity
          </h1>
          <p className="text-[#2E5A74] text-lg max-w-2xl mx-auto">
            Paste your bio, resume summary, or a list of skills below. Our AI
            will extract your expertise and match you with the perfect role.
          </p>
        </div>

        {/* --- Input Section --- */}
        <div className="bg-white p-6 rounded-2xl shadow-xl shadow-[#1B3A4B]/5 border border-[#D1B18B]/20 mb-12">
          <label className="block text-sm font-bold text-[#1B3A4B] mb-2 ml-1">
            Tell us about yourself
          </label>
          <div className="relative">
            <textarea
              className="w-full bg-[#F7EFE7]/30 border border-[#D1B18B]/30 rounded-xl p-4 text-[#1B3A4B] placeholder-[#1B3A4B]/40 focus:ring-2 focus:ring-[#1B3A4B] focus:border-transparent outline-none transition-all resize-y min-h-[120px]"
              placeholder="e.g. I am a Junior Backend Developer proficient in Python and FastAPI. I have experience building REST APIs and working with PostgreSQL databases..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="absolute bottom-3 right-3">
              <button
                onClick={handleMatch}
                disabled={loading || !text.trim()}
                className="bg-[#1B3A4B] hover:bg-[#2E5A74] text-white px-6 py-2.5 rounded-lg font-bold shadow-lg shadow-[#1B3A4B]/20 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-4 w-4 text-white"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <FaMagic className="text-[#D1B18B]" />
                    Find Matches
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Extracted Skills Chips */}
          {skills.length > 0 && (
            <div className="mt-6 border-t border-dashed border-[#1B3A4B]/10 pt-4">
              <p className="text-xs font-bold text-[#1B3A4B]/60 uppercase mb-2">
                AI Extracted Skills:
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-[#1B3A4B]/5 text-[#1B3A4B] px-3 py-1 rounded-full text-xs font-semibold border border-[#1B3A4B]/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* --- Results Section --- */}
        {results.length > 0 && (
          <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold text-[#1B3A4B] mb-6 flex items-center gap-2">
              <FaBriefcase className="text-[#729BA3]" />
              Top Matches For You
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((job) => (
                <div
                  key={job.id}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-[#D1B18B]/30 hover:shadow-lg hover:border-[#1B3A4B]/20 transition-all group flex flex-col h-full"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      {/* Avatar */}
                      <div
                        className="w-12 h-12 rounded-xl text-white flex items-center justify-center font-bold text-xl shadow-sm flex-shrink-0"
                        style={{
                          backgroundColor: getAvatarColor(job.company || "C"),
                        }}
                      >
                        {(job.company || "C").charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#1B3A4B] line-clamp-1 group-hover:text-[#729BA3] transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-sm text-[#2E5A74] font-medium">
                          {job.company} • {job.location || "Remote"}
                        </p>
                      </div>
                    </div>

                    {/* Match Score Badge */}
                    <div className="flex flex-col items-end flex-shrink-0">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          job.skillMatchPercentage >= 70
                            ? "bg-green-100 text-green-700 border border-green-200"
                            : job.skillMatchPercentage >= 40
                            ? "bg-yellow-50 text-yellow-700 border border-yellow-200"
                            : "bg-gray-100 text-gray-600 border border-gray-200"
                        }`}
                      >
                        {job.skillMatchPercentage}% Match
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#2E5A74]/80 mb-6 line-clamp-3 leading-relaxed flex-grow">
                    {job.description}
                  </p>

                  {/* Skills Section */}
                  <div className="space-y-4 mt-auto">
                    
                    {/* 1. MATCHED SKILLS (Green) */}
                    {job.matchedSkills.length > 0 && (
                      <div>
                        <p className="text-[10px] font-bold text-[#1B3A4B]/50 uppercase tracking-wide mb-1.5 flex items-center gap-1">
                          <FaCheckCircle className="text-green-500" /> Matches
                        </p>
                        <div className="flex gap-1.5 flex-wrap">
                          {job.matchedSkills.map((skill, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 bg-green-50 text-green-700 border border-green-100 rounded text-[11px] font-semibold"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 2. MISSING SKILLS (Red/Gray) - Directly from Backend */}
                    {job.missingSkills.length > 0 && (
                      <div>
                        <p className="text-[10px] font-bold text-[#1B3A4B]/50 uppercase tracking-wide mb-1.5 flex items-center gap-1">
                           <FaExclamationCircle className="text-red-400" /> Missing
                        </p>
                        <div className="flex gap-1.5 flex-wrap">
                          {job.missingSkills.slice(0, 5).map((skill, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 bg-red-50 text-red-600 border border-red-100 rounded text-[11px] font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                          
                          {job.missingSkills.length > 5 && (
                            <span className="text-[10px] text-gray-400 self-center">
                              +{job.missingSkills.length - 5} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                  </div>

                  <button className="w-full mt-6 bg-[#F7EFE7] hover:bg-[#1B3A4B] hover:text-white text-[#1B3A4B] py-3 rounded-xl font-bold transition-all duration-300 border border-[#1B3A4B]/10">
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}