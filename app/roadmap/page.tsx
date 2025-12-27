"use client";
import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import AppNavbar from '@/components/AppNavbar';
import Footer from '@/components/landing/Footer';

// Data: Custom Roadmaps for each role
const roadmapData: Record<string, { title: string, weeks: { id: number, title: string, desc: string, tasks: string[] }[] }> = {
  "Junior Backend Developer": {
    title: "Backend Mastery Path",
    weeks: [
      { id: 1, title: "Testing & Code Quality", desc: "Mastering PyTest and writing robust unit tests.", tasks: ["Setup PyTest environment", "Write first unit test for API endpoints", "Learn Mocking and Fixtures"] },
      { id: 2, title: "Containerization", desc: "Packaging your application with Docker.", tasks: [] },
      { id: 3, title: "Serverless on AWS", desc: "Deploying functions to the cloud.", tasks: [] },
      { id: 4, title: "CI/CD Pipeline", desc: "Automating the deployment process.", tasks: [] }
    ]
  },
  "Frontend Developer": {
    title: "Modern Frontend Path",
    weeks: [
      { id: 1, title: "Advanced React Patterns", desc: "Hooks, Context API, and Performance Optimization.", tasks: ["Master useMemo and useCallback", "Implement Global State with Context", "Build a Custom Hook"] },
      { id: 2, title: "TypeScript Integration", desc: "Adding type safety to your codebase.", tasks: [] },
      { id: 3, title: "Next.js & SSR", desc: "Server-side rendering and static site generation.", tasks: [] },
      { id: 4, title: "Testing & Accessibility", desc: "Jest, React Testing Library, and WCAG compliance.", tasks: [] }
    ]
  },
  "Data Scientist": {
    title: "Data Science to Production",
    weeks: [
      { id: 1, title: "Advanced Data Manipulation", desc: "Pandas optimization and complex SQL queries.", tasks: ["Optimize Pandas DataFrames", "Write Window Functions in SQL", "Clean a messy dataset"] },
      { id: 2, title: "Machine Learning Pipelines", desc: "Building reproducible ML workflows.", tasks: [] },
      { id: 3, title: "Model Deployment", desc: "Serving models via Flask/FastAPI.", tasks: [] },
      { id: 4, title: "Deep Learning Basics", desc: "Introduction to Neural Networks with PyTorch.", tasks: [] }
    ]
  }
};

function RoadmapContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || "Junior Backend Developer";
  const data = roadmapData[role] || roadmapData["Junior Backend Developer"];
  
  const [completedTasks, setCompletedTasks] = useState<number[]>([0]); // Default 0 just to show progress

  const toggleTask = (taskName: string) => {
    // specific logic for task toggling (simplified for demo)
  };

  return (
    <div className="min-h-screen bg-[#F7EFE7]">
      <AppNavbar />
      <div className="max-w-4xl mx-auto px-4 py-12">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#1B3A4B]">Your Learning Path</h1>
          <p className="text-[#2E5A74]">A personalized 4-week roadmap to become a Job-Ready <span className="font-bold">{role}</span>.</p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white p-6 rounded-2xl shadow-sm mb-8 border border-[#D1B18B]/30">
          <div className="flex justify-between text-sm font-bold text-[#1B3A4B] mb-2">
            <span>TOTAL PROGRESS</span>
            <span>8%</span>
          </div>
          <div className="h-4 bg-[#F7EFE7] rounded-full overflow-hidden">
            <div className="h-full bg-[#729BA3]" style={{ width: `8%` }}></div>
          </div>
        </div>

        {/* Render Weeks Dynamically */}
        {data.weeks.map((week, index) => {
          const isFirst = index === 0; // Only make the first week active/expanded
          
          if (isFirst) {
            return (
              <div key={week.id} className="mb-6">
                <div className="bg-white rounded-t-2xl p-6 border-l-4 border-[#729BA3] shadow-md relative overflow-hidden">
                  <div className="flex justify-between items-start mb-4">
                     <div>
                        <span className="bg-[#729BA3]/10 text-[#729BA3] px-3 py-1 rounded text-xs font-bold uppercase">In Progress</span>
                        <h3 className="text-xl font-bold text-[#1B3A4B] mt-2">Week {week.id}: {week.title}</h3>
                        <p className="text-[#2E5A74] text-sm">{week.desc}</p>
                     </div>
                  </div>
                  
                  <div className="space-y-3 mt-4">
                     {week.tasks.map((task, i) => (
                       <div key={i} className="flex items-center p-3 rounded-lg border border-[#D1B18B]/20 cursor-pointer hover:bg-[#F7EFE7] transition-colors">
                          <div className={`w-5 h-5 rounded border border-[#D1B18B] bg-white flex items-center justify-center mr-3`}></div>
                          <span className="text-[#1B3A4B] font-medium">{task}</span>
                       </div>
                     ))}
                  </div>
                </div>
              </div>
            );
          } else {
             return (
              <div key={week.id} className="bg-[#F7EFE7] border border-[#1B3A4B]/5 rounded-2xl p-6 mb-4 opacity-75 grayscale-[0.5] relative">
                 <div className="absolute right-6 top-6 text-[#1B3A4B]/30">
                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                 </div>
                 <span className="text-xs font-bold text-[#1B3A4B]/50 uppercase tracking-widest">Locked</span>
                 <h3 className="text-lg font-bold text-[#1B3A4B]/70">Week {week.id}: {week.title}</h3>
                 <p className="text-sm text-[#1B3A4B]/50">{week.desc}</p>
              </div>
            );
          }
        })}

        <div className="mt-8 text-center">
          {/* PASS THE ROLE FORWARD to the Internships Page */}
          <Link 
            href={`/match?role=${encodeURIComponent(role)}`} 
            className="inline-block bg-[#1B3A4B] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all cursor-pointer"
          >
            Find Matching Internships
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default function RoadmapPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading Roadmap...</div>}>
      <RoadmapContent />
    </Suspense>
  );
}