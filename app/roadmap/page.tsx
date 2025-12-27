"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import AppNavbar from '@/components/AppNavbar';

export default function RoadmapPage() {
  const [completedTasks, setCompletedTasks] = useState<number[]>([1]);

  const toggleTask = (id: number) => {
    if (completedTasks.includes(id)) {
      setCompletedTasks(completedTasks.filter(t => t !== id));
    } else {
      setCompletedTasks([...completedTasks, id]);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7EFE7]">
      <AppNavbar />
      <div className="max-w-4xl mx-auto px-4 py-12">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#1B3A4B]">Your Learning Path</h1>
          <p className="text-[#2E5A74]">A personalized 4-week roadmap to become a Job-Ready Backend Developer.</p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white p-6 rounded-2xl shadow-sm mb-8 border border-[#D1B18B]/30">
          <div className="flex justify-between text-sm font-bold text-[#1B3A4B] mb-2">
            <span>TOTAL PROGRESS</span>
            <span>{Math.round((completedTasks.length / 12) * 100)}%</span>
          </div>
          <div className="h-4 bg-[#F7EFE7] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#729BA3] transition-all duration-500 ease-out" 
              style={{ width: `${(completedTasks.length / 12) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Week 1 (Active) */}
        <div className="mb-6">
          <div className="bg-white rounded-t-2xl p-6 border-l-4 border-[#729BA3] shadow-md relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
               <div>
                  <span className="bg-[#729BA3]/10 text-[#729BA3] px-3 py-1 rounded text-xs font-bold uppercase">In Progress</span>
                  <h3 className="text-xl font-bold text-[#1B3A4B] mt-2">Week 1: Testing & Code Quality</h3>
                  <p className="text-[#2E5A74] text-sm">Mastering PyTest and writing robust unit tests.</p>
               </div>
            </div>
            
            {/* Tasks */}
            <div className="space-y-3 mt-4">
               {[
                 {id: 1, text: "Setup PyTest environment"},
                 {id: 2, text: "Write first unit test for API endpoints"},
                 {id: 3, text: "Learn Mocking and Fixtures"}
               ].map(task => (
                 <div key={task.id} 
                      onClick={() => toggleTask(task.id)}
                      className="flex items-center p-3 rounded-lg border border-[#D1B18B]/20 cursor-pointer hover:bg-[#F7EFE7] transition-colors">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center mr-3 transition-colors ${completedTasks.includes(task.id) ? 'bg-[#729BA3] border-[#729BA3]' : 'border-[#D1B18B] bg-white'}`}>
                       {completedTasks.includes(task.id) && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                    </div>
                    <span className={`text-[#1B3A4B] font-medium ${completedTasks.includes(task.id) ? 'line-through text-opacity-50' : ''}`}>{task.text}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Locked Weeks */}
        {[
          { week: 2, title: "Week 2: Containerization", desc: "Packaging your application with Docker." },
          { week: 3, title: "Week 3: Serverless on AWS", desc: "Deploying functions to the cloud." },
          { week: 4, title: "Week 4: CI/CD Pipeline", desc: "Automating the deployment process." }
        ].map((item) => (
          <div key={item.week} className="bg-[#F7EFE7] border border-[#1B3A4B]/5 rounded-2xl p-6 mb-4 opacity-75 grayscale-[0.5] relative">
             <div className="absolute right-6 top-6 text-[#1B3A4B]/30">
               <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
             </div>
             <span className="text-xs font-bold text-[#1B3A4B]/50 uppercase tracking-widest">Locked</span>
             <h3 className="text-lg font-bold text-[#1B3A4B]/70">{item.title}</h3>
             <p className="text-sm text-[#1B3A4B]/50">{item.desc}</p>
          </div>
        ))}

        <div className="mt-8 text-center">
          <Link href="/match" className="inline-block bg-[#1B3A4B] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
            Find Matching Internships
          </Link>
        </div>
      </div>
    </div>
  );
}