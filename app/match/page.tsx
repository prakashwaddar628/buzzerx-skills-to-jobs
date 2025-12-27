"use client";
import React from 'react';
import AppNavbar from '@/components/AppNavbar';

export default function MatchPage() {
  return (
    <div className="min-h-screen bg-[#F7EFE7]">
      <AppNavbar />
      <div className="max-w-6xl mx-auto px-4 py-12">
        
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-[#1B3A4B] mb-2">Recommended for You</h1>
          <p className="text-[#2E5A74]">Based on your skills analysis, these are your best matches.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Job Card 1 */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D1B18B]/30 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#1B3A4B] text-white flex items-center justify-center font-bold text-xl">
                  C
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1B3A4B]">Junior Backend Engineer</h3>
                  <p className="text-sm text-[#2E5A74]">CloudScale Systems</p>
                </div>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">98% Match</span>
            </div>
            
            <div className="flex gap-2 mb-6 text-xs font-medium text-[#1B3A4B]">
               <span className="px-2 py-1 bg-[#F7EFE7] rounded border border-[#D1B18B]/20">Remote / Bengaluru</span>
               <span className="px-2 py-1 bg-[#F7EFE7] rounded border border-[#D1B18B]/20">Posted 2 days ago</span>
            </div>

            <div className="flex gap-2 mb-6 flex-wrap">
              {['Python', 'FastAPI', 'PostgreSQL'].map(skill => (
                <span key={skill} className="px-3 py-1 bg-[#1B3A4B]/5 text-[#1B3A4B] rounded-full text-xs font-semibold">
                  {skill}
                </span>
              ))}
            </div>

            <button className="w-full bg-[#1B3A4B] hover:bg-[#2E5A74] text-white py-3 rounded-lg font-bold transition-colors">
              Apply Now
            </button>
          </div>

          {/* Job Card 2 */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D1B18B]/30 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#D1B18B] text-white flex items-center justify-center font-bold text-xl">
                  F
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1B3A4B]">API Development Intern</h3>
                  <p className="text-sm text-[#2E5A74]">FinTech Now</p>
                </div>
              </div>
              <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">85% Match</span>
            </div>
            
            <div className="flex gap-2 mb-6 text-xs font-medium text-[#1B3A4B]">
               <span className="px-2 py-1 bg-[#F7EFE7] rounded border border-[#D1B18B]/20">Mumbai (Hybrid)</span>
               <span className="px-2 py-1 bg-[#F7EFE7] rounded border border-[#D1B18B]/20">Posted 5 hrs ago</span>
            </div>

            <div className="flex gap-2 mb-6 flex-wrap">
              <span className="px-3 py-1 bg-[#1B3A4B]/5 text-[#1B3A4B] rounded-full text-xs font-semibold">Git</span>
              <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-semibold">+ Docker</span>
              <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-semibold">+ Azure Functions</span>
            </div>

            <button className="w-full border-2 border-[#1B3A4B] text-[#1B3A4B] hover:bg-[#1B3A4B] hover:text-white py-3 rounded-lg font-bold transition-colors">
              Apply Now
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}