"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/landing/Footer";
import { toast } from "react-toastify";

interface WeekPlan {
  week: number;
  theme: string;
  description: string;
  tasks: string[];
  resources: string[];
}

// 1. Rename the main logic to "RoadmapContent"
function RoadmapContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "Software Engineer";
  const gapsParam = searchParams.get("gaps");
  // Safely parse gaps, handling potential null/undefined
  const gaps = gapsParam ? JSON.parse(decodeURIComponent(gapsParam)) : [];

  const [loading, setLoading] = useState(true);
  const [roadmap, setRoadmap] = useState<WeekPlan[]>([]);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const generateRoadmap = async () => {
      try {
        const res = await fetch("/api/roadmap", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role, gaps }),
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.error);

        setRoadmap(data.roadmap);
      } catch (error) {
        console.error(error);
        toast.error("Failed to generate roadmap");
      } finally {
        setLoading(false);
      }
    };

    generateRoadmap();
  }, [role, gaps]); // Added dependencies for safety

  return (
    <div className="min-h-screen bg-[#F7EFE7]">
      <AppNavbar />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-[#1B3A4B] mb-4">
            Personalized Learning Path
          </h1>
          <p className="text-[#2E5A74]">
            Tailored for <span className="font-bold">{role}</span> to bridge your specific gaps.
          </p>
        </div>

        {loading ? (
          <div className="space-y-6 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-40 bg-white rounded-2xl shadow-sm"></div>
            ))}
          </div>
        ) : (
          <div className="relative border-l-4 border-[#D1B18B]/30 ml-4 space-y-12">
            {roadmap.map((week, index) => (
              <div key={index} className="relative pl-8">
                {/* Timeline Dot */}
                <div className="absolute -left-[14px] top-0 w-6 h-6 bg-[#1B3A4B] rounded-full border-4 border-[#F7EFE7]"></div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D1B18B]/20 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-[#D1B18B] uppercase tracking-wider">
                      Week {week.week}
                    </span>
                    <span className="bg-[#1B3A4B]/5 text-[#1B3A4B] px-3 py-1 rounded-full text-xs font-semibold">
                      {week.theme}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#1B3A4B] mb-2">{week.theme}</h3>
                  <p className="text-[#2E5A74] mb-6 text-sm">{week.description}</p>

                  <div className="space-y-4">
                    <div className="bg-[#F7EFE7]/50 p-4 rounded-xl">
                      <h4 className="font-bold text-[#1B3A4B] mb-2 text-sm">Action Items</h4>
                      <ul className="list-disc list-inside space-y-2">
                        {week.tasks.map((task, i) => (
                          <li key={i} className="text-[#2E5A74] text-sm marker:text-[#D1B18B]">
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

// 2. Export the Main Page Component which simply wraps the content in Suspense
export default function RoadmapPage() {
  return (
    // The fallback is shown briefly while Next.js identifies the URL parameters
    <Suspense fallback={<div className="min-h-screen bg-[#F7EFE7] flex items-center justify-center">Loading Roadmap...</div>}>
      <RoadmapContent />
    </Suspense>
  );
}