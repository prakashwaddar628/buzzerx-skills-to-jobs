import React from 'react';
import Link from 'next/link';

const CTA = () => {
  return (
    <section className="py-20 bg-[#D1B18B] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl font-bold text-[#1B3A4B] mb-6">
          Ready to become job-ready?
        </h2>
        <p className="text-xl text-[#1B3A4B]/80 mb-10 max-w-2xl mx-auto">
          Turn your learning into verifying skills. Join the platform powered by Microsoft Azure AI.
        </p>
        
        {/* FIXED: Buttons are now Links with explicit cursor pointers */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link 
            href="/signup" 
            className="inline-block bg-[#1B3A4B] text-white px-8 py-4 rounded-full font-bold hover:bg-[#2E5A74] transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-95 cursor-pointer"
          >
            Get Early Access
          </Link>
          
          <Link 
            href="/analyze" 
            className="inline-block bg-white/50 text-[#1B3A4B] border border-[#1B3A4B]/10 px-8 py-4 rounded-full font-bold hover:bg-white transition-all active:scale-95 cursor-pointer"
          >
            View Demo
          </Link>
        </div>
      </div>
      
      {/* Abstract Background pattern */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute right-0 top-0 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
        <div className="absolute left-0 bottom-0 w-64 h-64 bg-[#729BA3] rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>
    </section>
  );
};

export default CTA;