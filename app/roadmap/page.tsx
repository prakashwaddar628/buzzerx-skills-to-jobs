"use client";
import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/landing/Footer";
import { roadmapData } from "@/app/data/roadmaps";

function RoadmapContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "Junior Backend Developer";
  const data = roadmapData[role] || roadmapData["Junior Backend Developer"];

  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const totalTasksInWeek1 = data.weeks[0].tasks.length;
  const progress =
    totalTasksInWeek1 === 0
      ? 0
      : Math.round((completedTasks.length / totalTasksInWeek1) * 25);

  const toggleTask = (weekId: number, taskIndex: number) => {
    const taskId = `week${weekId}-task${taskIndex}`;

    if (completedTasks.includes(taskId)) {
      setCompletedTasks((prev) => prev.filter((id) => id !== taskId));
    } else {
      setCompletedTasks((prev) => [...prev, taskId]);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7EFE7]">
      <AppNavbar />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#1B3A4B]">
            Your Learning Path
          </h1>
          <p className="text-[#2E5A74]">
            A personalized 4-week roadmap to become a Job-Ready{" "}
            <span className="font-bold">{role}</span>.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm mb-8 border border-[#D1B18B]/30">
          <div className="flex justify-between text-sm font-bold text-[#1B3A4B] mb-2">
            <span>TOTAL PROGRESS</span>
            <span>{progress}%</span>
          </div>
          <div className="h-4 bg-[#F7EFE7] rounded-full overflow-hidden shadow-inner">
            <div
              className="h-full bg-[#1B3A4B] transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {data.weeks.map((week, index) => {
          const isFirst = index === 0;

          if (isFirst) {
            return (
              <div key={week.id} className="mb-6">
                <div className="bg-white rounded-xl border-l-4 border-[#1B3A4B] shadow-md relative overflow-hidden p-6 transition-all hover:shadow-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="bg-[#E6FFFA] text-[#1B3A4B] border border-[#1B3A4B]/20 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">
                        In Progress
                      </span>
                      <h3 className="text-xl font-bold text-[#1B3A4B] mt-3">
                        Week {week.id}: {week.title}
                      </h3>
                      <p className="text-[#2E5A74] text-sm mt-1">{week.desc}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mt-6">
                    {week.tasks.map((task, i) => {
                      const taskId = `week${week.id}-task${i}`;
                      const isChecked = completedTasks.includes(taskId);

                      return (
                        <button
                          key={i}
                          onClick={() => toggleTask(week.id, i)}
                          className={`w-full flex items-center p-3 rounded-lg border transition-all duration-200 group text-left cursor-pointer active:scale-[0.99] ${
                            isChecked
                              ? "bg-[#F7EFE7] border-[#1B3A4B]/10"
                              : "bg-white border-[#D1B18B]/30 hover:border-[#1B3A4B]/30 hover:bg-[#F7EFE7]/30"
                          }`}
                        >
                          <div
                            className={`w-6 h-6 rounded flex items-center justify-center border transition-colors mr-3 flex-shrink-0 ${
                              isChecked
                                ? "bg-[#1B3A4B] border-[#1B3A4B]"
                                : "bg-white border-[#D1B18B] group-hover:border-[#1B3A4B]"
                            }`}
                          >
                            {isChecked && (
                              <svg
                                className="w-3.5 h-3.5 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={3}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </div>

                          <span
                            className={`font-medium transition-colors text-sm sm:text-base ${
                              isChecked
                                ? "text-[#1B3A4B]/50 line-through decoration-[#D1B18B]"
                                : "text-[#1B3A4B]"
                            }`}
                          >
                            {task}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          } else {
            return (
              <div
                key={week.id}
                className="bg-[#F7EFE7] border border-[#1B3A4B]/5 rounded-xl p-6 mb-4 opacity-70 grayscale relative"
              >
                <div className="absolute right-6 top-6 text-[#1B3A4B]/40">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <span className="text-xs font-bold text-[#1B3A4B]/50 uppercase tracking-widest">
                  Locked
                </span>
                <h3 className="text-lg font-bold text-[#1B3A4B]/70 mt-1">
                  Week {week.id}: {week.title}
                </h3>
                <p className="text-sm text-[#1B3A4B]/50">{week.desc}</p>
              </div>
            );
          }
        })}

        <div className="mt-12 text-center">
          <Link
            href={`/match?role=${encodeURIComponent(role)}`}
            className="inline-block bg-[#1B3A4B] text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-[#1B3A4B]/20 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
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
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7EFE7] flex items-center justify-center">
          <div className="animate-spin h-8 w-8 border-4 border-[#1B3A4B] border-t-transparent rounded-full"></div>
        </div>
      }
    >
      <RoadmapContent />
    </Suspense>
  );
}
