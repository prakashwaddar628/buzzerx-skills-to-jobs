import React from 'react';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-[#1B3A4B] overflow-hidden">
      {/* FIX: Added pointer-events-none so these don't block clicks */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#729BA3]/10 blur-3xl animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#D1B18B]/10 blur-3xl pointer-events-none"></div>

      {/* FIX: Added relative z-20 to ensure content is ON TOP of background */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
        
        <span className="inline-block py-1 px-3 rounded-full bg-[#2E5A74]/50 border border-[#729BA3]/30 text-[#F7EFE7] text-sm font-medium mb-6">
          Powered by Microsoft Azure AI
        </span>

        <h1 className="text-5xl md:text-7xl font-extrabold text-[#F7EFE7] tracking-tight mb-6 leading-tight">
          Build skills that actually <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D1B18B] to-[#729BA3]">
            get hired.
          </span>
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-xl text-[#F7EFE7]/80 mb-10">
          Stop guessing what to learn. DevPath validates your skills, guides your learning, and connects you with real internships and jobs.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/signup" className="bg-[#729BA3] hover:bg-[#F7EFE7] hover:text-[#1B3A4B] text-white text-lg px-8 py-4 rounded-full font-bold transition-all shadow-xl shadow-[#729BA3]/20 transform hover:-translate-y-1 active:scale-95 text-center cursor-pointer z-30">
            Get Early Access
          </Link>
          <Link href="/analyze" className="bg-transparent border-2 border-[#F7EFE7]/20 hover:border-[#D1B18B] text-[#F7EFE7] text-lg px-8 py-4 rounded-full font-semibold transition-all hover:bg-[#F7EFE7]/5 active:scale-95 text-center cursor-pointer z-30">
            View Demo
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;