"use client";
import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import AppNavbar from '@/components/AppNavbar';
import Footer from '@/components/landing/Footer';

// Data: Custom Jobs for each role
const jobData: Record<string, { title: string, company: string, match: string, skills: string[], location: string, color: string, letter: string }[]> = {
  "Junior Backend Developer": [
    { title: "Junior Backend Engineer", company: "CloudScale Systems", match: "98%", skills: ["Python", "FastAPI", "PostgreSQL"], location: "Remote", color: "#1B3A4B", letter: "C" },
    { title: "API Development Intern", company: "FinTech Now", match: "85%", skills: ["Git", "Docker", "Azure"], location: "Mumbai (Hybrid)", color: "#D1B18B", letter: "F" }
  ],
  "Frontend Developer": [
    { title: "React Developer Intern", company: "Creative Pixel", match: "96%", skills: ["React", "Tailwind", "Figma"], location: "Bengaluru", color: "#729BA3", letter: "P" },
    { title: "Junior UI Engineer", company: "WebFlows Inc", match: "88%", skills: ["TypeScript", "Next.js", "CSS"], location: "Remote", color: "#2E5A74", letter: "W" }
  ],
  "Data Scientist": [
    { title: "Data Analyst Intern", company: "Insight Corp", match: "95%", skills: ["Python", "SQL", "Tableau"], location: "Gurgaon", color: "#1B3A4B", letter: "I" },
    { title: "Jr. Machine Learning Eng", company: "AI Solutions", match: "82%", skills: ["PyTorch", "Pandas", "AWS"], location: "Remote", color: "#D1B18B", letter: "A" }
  ]
};

function MatchContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || "Junior Backend Developer";
  const jobs = jobData[role] || jobData["Junior Backend Developer"];

  return (
    <div className="min-h-screen bg-[#F7EFE7]">
      <AppNavbar />
      <div className="max-w-6xl mx-auto px-4 py-12">
        
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-[#1B3A4B] mb-2">Recommended for You</h1>
          <p className="text-[#2E5A74]">Showing top matches for <span className="font-bold">{role}</span> positions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {jobs.map((job, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-[#D1B18B]/30 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg text-white flex items-center justify-center font-bold text-xl" style={{ backgroundColor: job.color }}>
                    {job.letter}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1B3A4B]">{job.title}</h3>
                    <p className="text-sm text-[#2E5A74]">{job.company}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${index === 0 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {job.match} Match
                </span>
              </div>
              
              <div className="flex gap-2 mb-6 text-xs font-medium text-[#1B3A4B]">
                 <span className="px-2 py-1 bg-[#F7EFE7] rounded border border-[#D1B18B]/20">{job.location}</span>
                 <span className="px-2 py-1 bg-[#F7EFE7] rounded border border-[#D1B18B]/20">Posted recently</span>
              </div>

              <div className="flex gap-2 mb-6 flex-wrap">
                {job.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-[#1B3A4B]/5 text-[#1B3A4B] rounded-full text-xs font-semibold">
                    {skill}
                  </span>
                ))}
              </div>

              <button className="w-full bg-[#1B3A4B] hover:bg-[#2E5A74] text-white py-3 rounded-lg font-bold transition-colors cursor-pointer active:scale-95">
                Apply Now
              </button>
            </div>
          ))}

        </div>
      </div>
      <Footer />
    </div>
  );
}

export default function MatchPage() {
  return (
    <Suspense fallback={<div className="p-10">Finding matches...</div>}>
      <MatchContent />
    </Suspense>
  );
}