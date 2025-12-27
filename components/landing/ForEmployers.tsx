import React from 'react';

const benefits = [
  "Skill-verified candidate pool",
  "Role-specific matching using Azure AI",
  "Faster internship & junior hiring",
  "Access to tier-2 & tier-3 talent",
  "Reduce bias in hiring",
  "Pre-assessed technical capabilities"
];

const ForEmployers = () => {
  return (
    <section id="employers" className="py-24 bg-[#F7EFE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          
          {/* Content */}
          <div className="lg:w-1/2">
            <h2 className="text-[#729BA3] font-semibold tracking-wide uppercase text-sm mb-2">For Employers</h2>
            <h3 className="text-4xl font-bold text-[#1B3A4B] mb-6">
              Hire talent that's already <span className="underline decoration-[#D1B18B] decoration-4 underline-offset-4">assessed.</span>
            </h3>
            <p className="text-lg text-[#2E5A74]/80 mb-8">
              Skip resume screening. Discover candidates who have already demonstrated the exact skills your role requires through our Azure AI powered platform.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-[#729BA3] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-[#1B3A4B] font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              {/* FIXED: Added 'a' tag with mailto and cursor-pointer */}
              <a 
                href="mailto:partners@devpath.com" 
                className="inline-block bg-[#1B3A4B] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#2E5A74] transition-all shadow-lg shadow-[#1B3A4B]/20 hover:shadow-none transform active:scale-95 cursor-pointer"
              >
                Partner with us
              </a>
            </div>
          </div>

          {/* Visual Side */}
          <div className="lg:w-1/2 w-full">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-[#D1B18B]/20">
              <div className="flex items-center justify-between mb-8 border-b border-[#F7EFE7] pb-4">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-[#D1B18B]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#729BA3]"></div>
                </div>
                <div className="text-xs text-[#2E5A74]/50 font-mono">candidate_match.json</div>
              </div>
              
              {/* Simulated Candidate Card */}
              <div className="flex items-center space-x-4 mb-6 p-4 bg-[#F7EFE7]/50 rounded-xl">
                <div className="w-12 h-12 rounded-full bg-[#729BA3] flex items-center justify-center text-white font-bold">JD</div>
                <div>
                  <div className="h-4 w-32 bg-[#1B3A4B]/20 rounded mb-2"></div>
                  <div className="h-3 w-24 bg-[#1B3A4B]/10 rounded"></div>
                </div>
                <div className="ml-auto px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-bold">98% Match</div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-[#F7EFE7]/30 rounded-xl opacity-70">
                <div className="w-12 h-12 rounded-full bg-[#D1B18B] flex items-center justify-center text-white font-bold">AS</div>
                <div>
                  <div className="h-4 w-32 bg-[#1B3A4B]/20 rounded mb-2"></div>
                  <div className="h-3 w-24 bg-[#1B3A4B]/10 rounded"></div>
                </div>
                <div className="ml-auto px-3 py-1 bg-[#2E5A74]/10 text-[#2E5A74] text-xs rounded-full font-bold">85% Match</div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ForEmployers;