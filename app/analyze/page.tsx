"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

interface AnalysisResult {
  score: number;
  roleMatch: string;
  strengths: string[];
  gaps: string[];
  recommendation: string;
}

export default function SkillAnalysis() {
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "complete">("loading");
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing analysis...");

  const results: AnalysisResult = {
    score: 78,
    roleMatch: "Good Match",
    strengths: ["Python (Advanced)", "FastAPI", "PostgreSQL", "Git Flow"],
    gaps: ["Docker / Containerization", "AWS Lambda", "Unit Testing (PyTest)"],
    recommendation:
      "Strong backend logic, but needs more focus on deployment & infrastructure.",
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setStatus("complete");
          return 100;
        }

        const newProgress = oldProgress + 2;
        if (newProgress < 30) setLoadingText("Parsing Resume & CV...");
        else if (newProgress < 60)
          setLoadingText("Analyzing GitHub Repositories...");
        else if (newProgress < 90)
          setLoadingText("Comparing against Junior Backend requirements...");
        else setLoadingText("Finalizing Score...");

        return newProgress;
      });
    }, 50);

    return () => clearInterval(timer);
  }, []);

  // --- ICONS ---
  const CheckIcon = () => (
    <svg
      className="w-5 h-5 text-green-500 mr-2"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 13l4 4L19 7"
      />
    </svg>
  );

  const AlertIcon = () => (
    <svg
      className="w-5 h-5 text-red-500 mr-2"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
      />
    </svg>
  );

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* LOADING */}
      {status === "loading" && (
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100">
          <div className="mb-6 flex items-center justify-centerrelative">
            {/* Spinning Circle Visual */}
            <div className="w-20 h-20 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mx-auto"></div>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Analyzing Profile
          </h2>
          <p className="text-gray-500 text-sm mb-6">{loadingText}</p>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2 overflow-hidden">
            <div
              className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-xs text-right text-gray-400">{progress}%</p>
        </div>
      )}

      {/* RESULTS */}
      {status === "complete" && (
        <div className="space-y-6 animate-fade-in-up">
          {/* Header Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col md:flex-row items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Analysis Complete
              </h2>
              <p className="text-gray-500">Based on your Resume & GitHub</p>
            </div>

            {/* Score Badge */}
            <div className="mt-4 md:mt-0 flex items-center bg-indigo-50 px-6 py-3 rounded-xl border border-indigo-100">
              <div className="text-right mr-4">
                <p className="text-xs text-indigo-600 font-bold uppercase tracking-wider">
                  Match Score
                </p>
                <p className="text-sm text-indigo-900 font-medium">
                  {results.roleMatch}
                </p>
              </div>
              <div className="h-12 w-12 flex items-center justify-center bg-indigo-600 text-white font-bold text-lg rounded-full shadow-md">
                {results.score}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* STRENGTHS COLUMN */}
            <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="bg-green-100 p-2 rounded-lg mr-3">
                  <svg
                    className="w-5 h-5 text-green-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </span>
                Identified Strengths
              </h3>
              <ul className="space-y-3">
                {results.strengths.map((skill, index) => (
                  <li
                    key={index}
                    className="flex items-center text-gray-700 bg-green-50 px-3 py-2 rounded-lg border border-green-100"
                  >
                    <CheckIcon />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* GAPS COLUMN */}
            <div className="bg-white rounded-2xl shadow-sm border border-red-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="bg-red-100 p-2 rounded-lg mr-3">
                  <svg
                    className="w-5 h-5 text-red-700"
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
                </span>
                Missing Skills (Gaps)
              </h3>
              <ul className="space-y-3">
                {results.gaps.map((skill, index) => (
                  <li
                    key={index}
                    className="flex items-center text-gray-700 bg-red-50 px-3 py-2 rounded-lg border border-red-100"
                  >
                    <AlertIcon />
                    {skill}
                  </li>
                ))}
              </ul>
              <div className="mt-4 text-xs text-gray-500 italic">
                * Adding these to your portfolio will increase your match score
                by ~15%
              </div>
            </div>
          </div>

          {/* AI Recommendation Footer */}
          <div className="bg-indigo-900 rounded-xl p-6 text-white shadow-lg">
            <h4 className="text-sm font-bold text-indigo-300 uppercase tracking-wide mb-2">
              AI Recommendation
            </h4>
            <p className="text-lg">{results.recommendation}</p>
            <button 
            className="mt-4 bg-white text-indigo-900 px-4 py-2 
            rounded-lg text-sm font-semibold hover:bg-indigo-50 transition-colors"
            onClick={()=> router.push('/roadmap')}>
              Generate Learning Path &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
