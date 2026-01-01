"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/landing/Footer";

interface AnalysisData {
  matchScore: number | string;
  strengths: string[];
  gaps: string[];
  recommendation: string;
}

export default function AnalyzeContent({ userId }: { userId: string }) {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "Junior Backend Developer";

  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);

  useEffect(() => {
    const runAnalysis = async () => {
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            role,
            userId,
          }),
        });

        if (!res.ok) {
          const errorData = await res.json();
          const errorMessage =
            errorData.error || errorData.details || "Unknown Server Error";
          alert(`Analysis Failed: ${errorMessage}`);
          throw new Error(errorMessage);
        }

        const data = await res.json();
        setAnalysis(data);
      } catch (err) {
        console.error("Analysis fetch error:", err);
        setLoading(false);
      }
    };

    if (userId) runAnalysis();
  }, [role, userId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7EFE7] flex flex-col">
        <AppNavbar />
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-24 h-24 border-4 border-[#D1B18B] border-t-[#1B3A4B] rounded-full animate-spin mb-8"></div>
          <h2 className="text-2xl font-bold text-[#1B3A4B] mb-2">
            Analyzing Profile
          </h2>
          <p className="text-[#2E5A74]">
            Comparing against <span className="font-semibold">{role}</span>{" "}
            requirements...
          </p>
          <div className="w-64 h-2 bg-[#D1B18B]/20 rounded-full mt-4 overflow-hidden">
            <div
              className="h-full bg-[#1B3A4B] transition-all duration-75"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="mt-2 text-sm text-[#1B3A4B] font-mono">{progress}%</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7EFE7]">
      <AppNavbar />
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#1B3A4B]">
              Analysis Complete
            </h1>
            <p className="text-[#2E5A74]">
              Target Role:{" "}
              <span className="font-bold text-[#1B3A4B]">{role}</span>
            </p>
          </div>
          <div className="bg-[#1B3A4B] text-white px-6 py-3 rounded-xl flex flex-col items-center shadow-lg">
            <span className="text-xs uppercase tracking-widest opacity-80">
              Match Score
            </span>
            <span className="text-2xl font-bold">{analysis?.matchScore}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D1B18B]/30">
            <h3 className="flex items-center text-lg font-bold text-[#1B3A4B] mb-6">
              <span className="w-2 h-6 bg-green-500 rounded-full mr-3"></span>
              Identified Strengths
            </h3>
            <div className="space-y-3">
              {analysis?.strengths?.map((skill: string) => (
                <div
                  key={skill}
                  className="flex items-center p-3 bg-green-50 rounded-lg border border-green-100"
                >
                  <svg
                    className="w-5 h-5 text-green-600 mr-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-[#1B3A4B] font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gaps */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D1B18B]/30">
            <h3 className="flex items-center text-lg font-bold text-[#1B3A4B] mb-6">
              <span className="w-2 h-6 bg-red-400 rounded-full mr-3"></span>
              Missing Skills (Gaps)
            </h3>
            <div className="space-y-3">
              {analysis?.gaps?.map((skill: string) => (
                <div
                  key={skill}
                  className="flex items-center p-3 bg-red-50 rounded-lg border border-red-100"
                >
                  <svg
                    className="w-5 h-5 text-red-500 mr-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                  <span className="text-[#1B3A4B] font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[#1B3A4B] rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between shadow-xl gap-6">
          <div className="mb-6 md:mb-0 max-w-lg">
            <span className="inline-block bg-[#729BA3] text-xs font-bold px-2 py-1 rounded mb-2">
              AI RECOMMENDATION
            </span>
            <p className="text-lg font-medium text-[#F7EFE7]">
              {analysis?.recommendation}
            </p>
          </div>

          {/* UPDATED: Button Group */}
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <Link
              href="/roadmap"
              className="bg-[#D1B18B] text-[#1B3A4B] hover:bg-white px-6 py-3 rounded-lg font-bold transition-colors text-center whitespace-nowrap"
            >
              Generate Learning Path &rarr;
            </Link>
            <Link
              href="/match"
              className="border border-[#D1B18B] text-[#D1B18B] px-6 py-3 rounded-lg font-bold hover:bg-[#D1B18B] hover:text-[#1B3A4B] transition-colors text-center whitespace-nowrap"
            >
              View Matched Jobs
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
