"use client";
import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/landing/Footer";

// Interface matching the API response
interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  requiredSkills: string[];
  matchedSkills: string[];
  skillMatchPercentage: number;
  finalScore: number;
  location?: string;
}

function MatchContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "Junior Backend Developer";

  const [results, setResults] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  const getAvatarColor = (name: string) => {
    const colors = ["#1B3A4B", "#729BA3", "#D1B18B", "#E76F51", "#264653"];
    return colors[name.length % colors.length];
  };

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);

        const res = await fetch("/api/match", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            skills: ["Python", "FastAPI", "React", "PostgreSQL", "Docker"], // Example user skills
            role: role,
          }),
        });

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        setResults(data.results || []);
      } catch (error) {
        console.error("Failed to fetch matches:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [role]);

  return (
    <div className="min-h-screen bg-[#F7EFE7]">
      <AppNavbar />
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-[#1B3A4B] mb-2">
            Recommended for You
          </h1>
          <p className="text-[#2E5A74]">
            Showing top matches for <span className="font-bold">{role}</span>{" "}
            positions.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-64 bg-white/50 rounded-2xl animate-pulse border border-[#D1B18B]/20"
              ></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.length > 0 ? (
              results.map((job) => (
                <div
                  key={job.id}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-[#D1B18B]/30 hover:shadow-lg transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-4">
                        {/* Generated Avatar */}
                        <div
                          className="w-12 h-12 rounded-lg text-white flex items-center justify-center font-bold text-xl flex-shrink-0"
                          style={{
                            backgroundColor: getAvatarColor(job.company || "C"),
                          }}
                        >
                          {(job.company || "C").charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-[#1B3A4B] line-clamp-1">
                            {job.title}
                          </h3>
                          <p className="text-sm text-[#2E5A74]">{job.company}</p>
                        </div>
                      </div>
                      
                      {/* Dynamic Match Score Badge */}
                      <span className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                          job.skillMatchPercentage >= 70 ? 'bg-green-100 text-green-700' : 
                          job.skillMatchPercentage >= 40 ? 'bg-yellow-100 text-yellow-700' : 
                          'bg-gray-100 text-gray-600'
                      }`}>
                        {job.skillMatchPercentage}% Match
                      </span>
                    </div>

                    <p className="text-sm text-[#2E5A74]/80 mb-4 line-clamp-3 leading-relaxed">
                      {job.description}
                    </p>

                    {/* Matched Skills Section */}
                    {job.matchedSkills.length > 0 && (
                        <div className="mb-4">
                            <p className="text-xs font-bold text-[#1B3A4B] mb-2 uppercase tracking-wide opacity-70">Your Matched Skills</p>
                            <div className="flex gap-2 flex-wrap">
                                {job.matchedSkills.map((skill, i) => (
                                    <span
                                    key={i}
                                    className="px-2 py-1 bg-green-50 text-green-700 border border-green-200 rounded text-xs font-semibold flex items-center gap-1"
                                    >
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                    {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* All Required Skills */}
                    <div className="mb-6">
                        <p className="text-xs font-bold text-[#1B3A4B] mb-2 uppercase tracking-wide opacity-50">All Required Skills</p>
                        <div className="flex gap-2 flex-wrap">
                        {job.requiredSkills.map((skill, i) => (
                            <span
                            key={i}
                            className={`px-2 py-1 rounded text-xs font-medium ${
                                job.matchedSkills.includes(skill) 
                                ? "hidden" // Hide duplicates if already shown in matched list
                                : "bg-[#1B3A4B]/5 text-[#1B3A4B]/70"
                            }`}
                            >
                            {skill}
                            </span>
                        ))}
                        </div>
                    </div>
                  </div>

                  {/* Debug/Score Info (Optional - good for verify) */}
                  {/* <div className="text-xs text-gray-400 mb-4 font-mono">
                      Score: {job.finalScore} | Relevance: {job["@search.score"]}
                  </div> */}

                  <button className="w-full bg-[#1B3A4B] hover:bg-[#2E5A74] text-white py-3 rounded-lg font-bold transition-colors cursor-pointer active:scale-95 mt-auto">
                    Apply Now
                  </button>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-20 text-[#2E5A74]">
                <p>No matches found. Try updating your profile skills.</p>
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default function MatchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F7EFE7] text-[#1B3A4B]">
          Finding matches...
        </div>
      }
    >
      <MatchContent />
    </Suspense>
  );
}