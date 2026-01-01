"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/landing/Footer";
import { roadmapData } from "@/app/data/roadmaps"; // Imports your data file
import { FaCheckCircle, FaLock, FaMapMarkerAlt, FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function RoadmapPage() {
  const searchParams = useSearchParams();
  // Default to Backend role if none provided
  const roleParam = searchParams.get("role") || "Junior Backend Developer";
  
  // Normalize role string to match keys in your data file
  const roleKey = Object.keys(roadmapData).find(
    k => k.toLowerCase() === roleParam.toLowerCase()
  ) || "Junior Backend Developer";

  const data = roadmapData[roleKey];
  
  // State to track which weeks are expanded
  const [expandedWeek, setExpandedWeek] = useState<number | null>(1);
  // State to simulate "checking off" tasks
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);

  const toggleTask = (task: string) => {
    if (completedTasks.includes(task)) {
      setCompletedTasks(completedTasks.filter(t => t !== task));
    } else {
      setCompletedTasks([...completedTasks, task]);
    }
  };

  if (!data) {
    return (
      <div className="min-h-screen bg-[#F7EFE7] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#1B3A4B]">Roadmap Not Found</h1>
          <p className="text-[#2E5A74]">We don&#39;t have a path for &quot;{roleParam}&quot; yet.</p>
          <a href="/analyze" className="text-[#D1B18B] underline mt-4 block">Go Back</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7EFE7] flex flex-col">
      <AppNavbar />

      <div className="max-w-4xl mx-auto w-full px-4 py-12 flex-1">
        
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="bg-[#D1B18B]/20 text-[#D1B18B] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-[#D1B18B]/30">
            AI Generated Path
          </span>
          <h1 className="text-4xl font-bold text-[#1B3A4B] mt-6 mb-3">
            {data.title}
          </h1>
          <p className="text-[#2E5A74] text-lg max-w-2xl mx-auto">
            A structured 4-week plan to bridge your skill gaps and land that 
            <span className="font-bold text-[#1B3A4B]"> {roleKey}</span> role.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-[#1B3A4B] before:via-[#D1B18B] before:to-transparent">
          
          {data.weeks.map((week, index) => {
            const isExpanded = expandedWeek === week.id;
            const isLocked = index > 0 && expandedWeek !== week.id && !completedTasks.length;

            return (
              <div key={week.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                
                {/* Timeline Dot */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#F7EFE7] bg-[#1B3A4B] text-[#F7EFE7] shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-bold z-10">
                  {week.id}
                </div>

                {/* Content Card */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl shadow-sm border border-[#1B3A4B]/5 hover:shadow-md transition-all">
                  <div 
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => setExpandedWeek(isExpanded ? null : week.id)}
                  >
                    <div>
                      <h3 className="font-bold text-xl text-[#1B3A4B]">{week.title}</h3>
                      <p className="text-sm text-[#2E5A74]">{week.desc}</p>
                    </div>
                    {isExpanded ? <FaChevronUp className="text-gray-400"/> : <FaChevronDown className="text-gray-400"/>}
                  </div>

                  {/* Tasks List (Expandable) */}
                  {isExpanded && (
                    <div className="mt-6 space-y-3 animate-fade-in">
                      {week.tasks.length > 0 ? (
                        week.tasks.map((task, i) => (
                          <div 
                            key={i} 
                            onClick={() => toggleTask(task)}
                            className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                              completedTasks.includes(task) 
                                ? "bg-green-50 border-green-200" 
                                : "bg-gray-50 border-gray-100 hover:bg-white hover:border-[#D1B18B]"
                            }`}
                          >
                            <div className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                                completedTasks.includes(task) ? "bg-green-500 border-green-500" : "border-gray-300"
                            }`}>
                              {completedTasks.includes(task) && <FaCheckCircle className="text-white text-xs" />}
                            </div>
                            <span className={`text-sm font-medium ${completedTasks.includes(task) ? "text-green-800 line-through opacity-70" : "text-[#1B3A4B]"}`}>
                              {task}
                            </span>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-gray-400 italic">No specific tasks defined for this week.</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

        </div>

        {/* Final CTA */}
        <div className="mt-16 text-center">
          <p className="text-[#2E5A74] mb-4 font-medium">Ready to test your new skills?</p>
          <a 
            href="/match" 
            className="inline-flex items-center gap-2 bg-[#1B3A4B] text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-[#2E5A74] hover:scale-105 transition-all"
          >
            <FaMapMarkerAlt />
            Find Jobs Matching This Roadmap
          </a>
        </div>

      </div>
      <Footer />
    </div>
  );
}