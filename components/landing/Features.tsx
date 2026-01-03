import React from "react";
import { Target, Cpu, TrendingUp } from "lucide-react";

export default function Features() {
  return (
    <section id="features" className="py-24 bg-[#F7EFE7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-bold text-[#729BA3] uppercase tracking-widest mb-3">
            Core Technology
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-[#1B3A4B] mb-6">
            Everything you need to{" "}
            <span className="text-[#D1B18B] italic">get hired.</span>
          </h3>
          <p className="text-[#5F6F73] text-lg">
            We don&apos;t just teach you. We analyze, guide, and verify your
            skills so employers trust your profile instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* Item 1: Large Span */}
          <div className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm border border-[#1B3A4B]/5 hover:shadow-xl transition-all duration-300">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#729BA3]/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-[#729BA3]/20"></div>

            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-12 h-12 bg-[#E6F0F2] rounded-xl flex items-center justify-center text-[#1B3A4B]">
                <Cpu size={24} />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-[#1B3A4B] mb-2">
                  AI-Powered Resume Analysis
                </h4>
                <p className="text-[#5F6F73]">
                  Our Gemini-1.5 engine scans your resume against thousands of
                  job descriptions to find your exact skill gaps in seconds, not
                  days.
                </p>
              </div>
            </div>
          </div>

          {/* Item 2: Vertical Span */}
          <div className="md:row-span-2 group relative overflow-hidden rounded-3xl bg-[#1B3A4B] p-8 shadow-xl">
            <div className="absolute top-0 right-0 w-full h-full bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D1B18B] rounded-full blur-[80px] opacity-20"></div>

            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-[#ffffff]/10 rounded-xl flex items-center justify-center text-[#D1B18B] mb-auto border border-white/10">
                <TrendingUp size={24} />
              </div>

              <h4 className="text-2xl font-bold text-white mb-2">
                Dynamic Roadmaps
              </h4>
              <p className="text-[#F7EFE7]/70 mb-8">
                Static courses are outdated. Get a week-by-week plan that adapts
                to what you already know.
              </p>

              {/* Visual decoration: Mock Timeline */}
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3 opacity-60">
                    <div className="w-2 h-2 rounded-full bg-[#D1B18B]"></div>
                    <div className="h-2 w-full bg-white/10 rounded-full"></div>
                  </div>
                ))}
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#729BA3] animate-pulse"></div>
                  <div className="h-2 w-2/3 bg-[#729BA3] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Item 3: Standard Box */}
          <div className="group relative overflow-hidden rounded-3xl bg-[#D1B18B] p-8 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-12 h-12 bg-[#1B3A4B]/10 rounded-xl flex items-center justify-center text-[#1B3A4B]">
                <Target size={24} />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-[#1B3A4B] mb-2">
                  Job Matching
                </h4>
                <p className="text-[#1B3A4B]/80 font-medium">
                  Connect with employers looking for your verified skills.
                </p>
              </div>
            </div>
          </div>

          {/* Item 4: Standard Box */}
          <div className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-sm border border-[#1B3A4B]/5 hover:shadow-xl transition-all duration-300">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-12 h-12 bg-[#E6F0F2] rounded-xl flex items-center justify-center text-[#1B3A4B]">
                <Target size={24} />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-[#1B3A4B] mb-2">
                  Skill Badges
                </h4>
                <p className="text-[#5F6F73]">
                  Earn badges that prove you know your stuff.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
