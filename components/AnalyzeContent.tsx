"use client";
import { useState, useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/landing/Footer";
import { toast } from "react-toastify";
import Link from "next/link";

interface APIResponse {
  score?: number;
  matchScore?: number;
  skills_match?: string[];
  strengths?: string[];
  missing_skills?: string[];
  gaps?: string[];
  summary?: string;
  recommendation?: string;
  improvement_tips?: string[];
}

interface AnalysisData {
  matchScore: number;
  strengths: string[];
  gaps: string[];
  recommendation: string;
}

export default function AnalyzeContent({ userId }: { userId: string }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const role = searchParams.get("role") || "Software Engineer";

  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);

  const hasAnalyzed = useRef(false);

  useEffect(() => {
    if (hasAnalyzed.current) return;
    hasAnalyzed.current = true;

    const runAnalysis = async () => {
      // Fake progress bar for better UX while waiting for AI
      const interval = setInterval(() => {
        setProgress((prev) => (prev < 90 ? prev + 10 : prev));
      }, 800);

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // Send userId AND role to the backend
          body: JSON.stringify({ role, userId }),
        });

        const data: APIResponse = await res.json();

        if (res.status === 404) {
          toast.warning("Please upload your resume first!");
          router.push("/onboarding");
          return;
        }

        if (!res.ok) {
          // @ts-expect-error ignore
          throw new Error(data.error || "Analysis failed");
        }

        clearInterval(interval);
        setProgress(100);
        setAnalysis({
          matchScore: data.score || data.matchScore || 0,
          strengths: data.skills_match || data.strengths || [],
          gaps: data.missing_skills || data.gaps || [],
          recommendation:
            data.summary ||
            (data.improvement_tips && data.improvement_tips[0]) ||
            "Focus on building core projects to improve your score.",
        });

        setLoading(false);
      } catch (err) {
        clearInterval(interval);
        console.error("Fetch Error:", err);
        toast.error("Something went wrong with the analysis.");
        setLoading(false);
      }
    };

    if (userId) runAnalysis();
  }, [role, userId, router]);

  // --- LOADING STATE ---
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
            Comparing against <span className="font-semibold">{role}</span>...
          </p>
          <div className="w-64 h-2 bg-[#D1B18B]/20 rounded-full mt-4 overflow-hidden">
            <div
              className="h-full bg-[#1B3A4B] transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="mt-2 text-sm text-[#1B3A4B] font-mono">{progress}%</p>
        </div>
      </div>
    );
  }

  // --- ERROR STATE ---
  if (!analysis) {
    return (
      <div className="min-h-screen bg-[#F7EFE7] flex flex-col">
        <AppNavbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-xl font-bold text-red-500 mb-4">
            Analysis Failed
          </h2>
          <p className="text-[#2E5A74] mb-6">
            We couldn&apos;t analyze your resume at this time.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-[#1B3A4B] text-white px-6 py-2 rounded-lg hover:bg-[#2E5A74] transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // --- SUCCESS STATE ---
  return (
    <div className="min-h-screen bg-[#F7EFE7]">
      <AppNavbar />
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#1B3A4B]">
              Analysis Complete
            </h1>
            <p className="text-[#2E5A74] mt-2">
              Target Role:{" "}
              <span className="font-bold text-[#1B3A4B] bg-[#D1B18B]/20 px-2 py-1 rounded">
                {role}
              </span>
            </p>
          </div>

          <div className="bg-[#1B3A4B] text-white px-8 py-4 rounded-xl flex flex-col items-center shadow-lg min-w-[140px]">
            <span className="text-xs uppercase tracking-widest opacity-80 mb-1">
              Match Score
            </span>
            <span
              className={`text-4xl font-bold ${
                analysis.matchScore >= 70
                  ? "text-green-400"
                  : analysis.matchScore >= 50
                  ? "text-yellow-400"
                  : "text-red-400"
              }`}
            >
              {analysis.matchScore}%
            </span>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Strengths Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D1B18B]/30 hover:shadow-md transition-shadow">
            <h3 className="flex items-center text-lg font-bold text-[#1B3A4B] mb-6">
              <span className="w-1.5 h-6 bg-green-500 rounded-full mr-3"></span>
              Identified Strengths
            </h3>
            {analysis.strengths.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {analysis.strengths.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-green-50 text-[#1B3A4B] font-medium text-sm rounded-lg border border-green-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic">
                No specific strengths detected yet.
              </p>
            )}
          </div>

          {/* Gaps Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D1B18B]/30 hover:shadow-md transition-shadow">
            <h3 className="flex items-center text-lg font-bold text-[#1B3A4B] mb-6">
              <span className="w-1.5 h-6 bg-red-400 rounded-full mr-3"></span>
              Missing Skills (Gaps)
            </h3>
            {analysis.gaps.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {analysis.gaps.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-red-50 text-[#1B3A4B] font-medium text-sm rounded-lg border border-red-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic">No major gaps found!</p>
            )}
          </div>
        </div>

        {/* Recommendation / Footer Card */}
        <div className="bg-[#1B3A4B] rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
          {/* Decorative Circle */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-[#D1B18B] opacity-10 rounded-full"></div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
            <div className="flex-1">
              <span className="inline-block bg-[#729BA3] text-[10px] font-bold px-2 py-1 rounded mb-3 tracking-wider">
                AI RECOMMENDATION
              </span>
              <p className="text-lg font-medium text-[#F7EFE7] leading-relaxed">
                {analysis.recommendation}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
              <Link
                href={{
                  pathname: "/roadmap",
                  query: {
                    role: role,
                    gaps: JSON.stringify(analysis.gaps),
                  },
                }}
                className="bg-[#D1B18B] text-[#1B3A4B] hover:bg-[#c4a076] px-6 py-3 rounded-lg font-bold transition-colors text-center shadow-lg"
              >
                Generate Roadmap &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
