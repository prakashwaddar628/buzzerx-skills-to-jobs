import React from 'react';
import Link from 'next/link';

const ForStudents = () => {
  return (
    <section id="students" className="py-24 bg-[#2E5A74] text-[#F7EFE7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="lg:w-1/2">
            <div className="inline-block px-4 py-1 rounded-full bg-[#729BA3]/20 border border-[#729BA3]/40 text-[#D1B18B] font-medium text-sm mb-6">
              For Students
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
              Built for students who want <span className="text-[#D1B18B]">real jobs.</span>
            </h2>
            <p className="text-lg text-[#F7EFE7]/80 mb-8 leading-relaxed">
              Stop guessing what to learn. DevPath turns your effort into verified skills that companies actually trust. We bridge the gap between academic theory and industry reality.
            </p>
            
            <ul className="space-y-4 mb-8">
              {['Verified Skill Badges', 'AI-Driven Roadmap', 'Direct Employer Connections'].map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#729BA3] flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-[#F7EFE7] font-medium">{item}</span>
                </li>
              ))}
            </ul>

            {/* FIXED: Turned this into a functional Link */}
            <Link 
              href="/roadmap" 
              className="inline-flex items-center gap-2 text-[#D1B18B] hover:text-white font-semibold transition-colors group cursor-pointer"
            >
              Learn more about student paths 
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>

          {/* Graphic/Visual Placeholder */}
          <div className="lg:w-1/2 w-full">
            <div className="relative rounded-2xl bg-[#1B3A4B] p-2 border border-[#729BA3]/30 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="bg-[#1B3A4B] rounded-xl overflow-hidden aspect-video relative flex items-center justify-center border border-white/5">
                <div className="text-center w-full px-8">
                   <div className="w-16 h-16 rounded-full bg-[#729BA3]/20 mx-auto mb-4 animate-pulse flex items-center justify-center text-[#729BA3]">
                      Code
                   </div>
                   <div className="h-4 w-3/4 bg-white/10 rounded mx-auto mb-2"></div>
                   <div className="h-4 w-1/2 bg-white/10 rounded mx-auto"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ForStudents;