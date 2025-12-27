"use client";
import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import AppNavbar from '@/components/AppNavbar';
import Footer from '@/components/landing/Footer';

// Define simulated data for different roles
const roleData: Record<string, { strengths: string[], gaps: string[], recommendation: string }> = {
  "Junior Backend Developer": {
    strengths: ['Python (Advanced)', 'FastAPI', 'PostgreSQL', 'Git Flow'],
    gaps: ['Docker / Containerization', 'AWS Lambda', 'Unit Testing (PyTest)'],
    recommendation: "Strong backend logic, but needs more focus on deployment & infrastructure."
  },
  "Frontend Developer": {
    strengths: ['React.js', 'Tailwind CSS', 'JavaScript (ES6+)', 'Responsive Design'],
    gaps: ['TypeScript Generics', 'Next.js Server Actions', 'Web Accessibility (a11y)'],
    recommendation: "Great visual skills, but needs to deepen knowledge of type safety and server-side rendering."
  },
  "Data Scientist": {
    strengths: ['Python (Pandas/NumPy)', 'SQL Queries', 'Data Visualization', 'Statistics'],
    gaps: ['Machine Learning Pipelines', 'Model Deployment (MLOps)', 'Deep Learning (PyTorch)'],
    recommendation: "Excellent analytical foundation, but needs practical experience deploying models to production."
  }
};

function AnalyzeContent() {
  const searchParams = useSearchParams();
  // Get role from URL or default to Backend if missing
  const role = searchParams.get('role') || "Junior Backend Developer";
  
  // Get data based on role (fallback to Backend if exact string match fails)
  const data = roleData[role] || roleData["Junior Backend Developer"];

  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // Simulate Analysis Loading
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 30); 
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7EFE7] flex flex-col">
        <AppNavbar />
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-24 h-24 border-4 border-[#D1B18B] border-t-[#1B3A4B] rounded-full animate-spin mb-8"></div>
          <h2 className="text-2xl font-bold text-[#1B3A4B] mb-2">Analyzing Profile</h2>
          {/* Dynamic Loading Text */}
          <p className="text-[#2E5A74]">Comparing against <span className="font-semibold">{role}</span> requirements...</p>
          <div className="w-64 h-2 bg-[#D1B18B]/20 rounded-full mt-4 overflow-hidden">
            <div className="h-full bg-[#1B3A4B] transition-all duration-75" style={{ width: `${progress}%` }}></div>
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
            <h1 className="text-3xl font-bold text-[#1B3A4B]">Analysis Complete</h1>
            <p className="text-[#2E5A74]">Target Role: <span className="font-bold text-[#1B3A4B]">{role}</span></p>
          </div>
          <div className="bg-[#1B3A4B] text-white px-6 py-3 rounded-xl flex flex-col items-center shadow-lg">
            <span className="text-xs uppercase tracking-widest opacity-80">Match Score</span>
            <span className="text-2xl font-bold">78</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Strengths */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D1B18B]/30">
            <h3 className="flex items-center text-lg font-bold text-[#1B3A4B] mb-6">
              <span className="w-2 h-6 bg-green-500 rounded-full mr-3"></span>
              Identified Strengths
            </h3>
            <div className="space-y-3">
              {data.strengths.map((skill) => (
                <div key={skill} className="flex items-center p-3 bg-green-50 rounded-lg border border-green-100">
                  <svg className="w-5 h-5 text-green-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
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
              {data.gaps.map((skill) => (
                <div key={skill} className="flex items-center p-3 bg-red-50 rounded-lg border border-red-100">
                  <svg className="w-5 h-5 text-red-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  <span className="text-[#1B3A4B] font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Recommendation Box */}
        <div className="bg-[#1B3A4B] rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between shadow-xl">
          <div className="mb-6 md:mb-0">
            <span className="inline-block bg-[#729BA3] text-xs font-bold px-2 py-1 rounded mb-2">AI RECOMMENDATION</span>
            <p className="text-lg font-medium text-[#F7EFE7]">
              {data.recommendation}
            </p>
          </div>
          <Link href="/roadmap" className="bg-[#D1B18B] text-[#1B3A4B] hover:bg-white px-6 py-3 rounded-lg font-bold transition-colors whitespace-nowrap cursor-pointer">
            Generate Learning Path &rarr;
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}

// Wrap in Suspense to safely use useSearchParams in Next.js
export default function AnalyzePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7EFE7] flex items-center justify-center">Loading...</div>}>
      <AnalyzeContent />
    </Suspense>
  );
}