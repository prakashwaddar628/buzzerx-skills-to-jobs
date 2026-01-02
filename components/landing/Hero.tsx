import React from 'react';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-40 bg-[#1B3A4B] overflow-hidden">
      
      {/* 1. Animated Background Blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] rounded-full bg-[#729BA3]/20 blur-[100px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[600px] h-[600px] rounded-full bg-[#D1B18B]/10 blur-[120px] pointer-events-none"></div>

      {/* 2. Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
        
        {/* 3. Modern Pill Badge */}
        <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-[#2E5A74]/30 border border-[#729BA3]/30 text-[#D1B18B] text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-md shadow-lg">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D1B18B] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D1B18B]"></span>
          </span>
          Microsoft Imagine Cup 2025
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-[#F7EFE7] tracking-tight mb-8 leading-[1.1]">
          Degrees are static. <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D1B18B] via-[#F7EFE7] to-[#729BA3]">
            Skills are dynamic.
          </span>
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-xl text-[#F7EFE7]/60 mb-10 leading-relaxed font-light">
          We use AI to validate your actual coding ability and generate a personalized roadmap to get you hired at top tech companies.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20">
          <Link href="/signup" className="group relative px-8 py-4 bg-[#D1B18B] rounded-full font-bold text-[#1B3A4B] shadow-[0_0_40px_-10px_rgba(209,177,139,0.5)] hover:shadow-[0_0_60px_-15px_rgba(209,177,139,0.6)] transition-all hover:-translate-y-1">
            <span className="relative z-10">Start for Free</span>
            <div className="absolute inset-0 rounded-full bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Link>
          <Link href="/analyze" className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-semibold text-[#F7EFE7] hover:bg-white/10 transition-all hover:-translate-y-1 backdrop-blur-sm">
             Live Analysis Demo
          </Link>
        </div>

        {/* 4. 3D Dashboard Tilt Effect */}
        <div className="relative mx-auto max-w-6xl perspective-[2000px]">
          <div className="relative transform rotate-x-12 hover:rotate-x-0 transition-transform duration-700 ease-out">
            <div className="bg-[#152e3c] rounded-2xl p-2 border border-[#729BA3]/30 shadow-2xl shadow-[#1B3A4B]">
               {/* This is the window chrome */}
               <div className="bg-[#0f2532] rounded-xl overflow-hidden aspect-[16/9] relative border border-white/5">
                  {/* Mock UI: Header */}
                  <div className="h-12 border-b border-white/5 flex items-center px-4 gap-2">
                     <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                     <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                     <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  </div>
                  
                  {/* Mock UI: Content */}
                  <div className="p-8 grid grid-cols-12 gap-6 h-full">
                     <div className="col-span-3 bg-[#1B3A4B]/50 rounded-lg border border-white/5 animate-pulse"></div>
                     <div className="col-span-9 grid grid-rows-3 gap-6">
                        <div className="row-span-1 bg-[#1B3A4B]/50 rounded-lg border border-white/5"></div>
                        <div className="row-span-2 grid grid-cols-2 gap-6">
                           <div className="bg-[#729BA3]/10 rounded-lg border border-[#729BA3]/20"></div>
                           <div className="bg-[#D1B18B]/10 rounded-lg border border-[#D1B18B]/20"></div>
                        </div>
                     </div>
                  </div>

                  {/* Overlay Label */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className="bg-black/30 backdrop-blur-md border border-white/10 px-6 py-3 rounded-full">
                        <span className="text-white font-mono text-sm">Analysis_Dashboard.tsx</span>
                     </div>
                  </div>
               </div>
            </div>
          </div>
          
          {/* Reflection/Glow under the dashboard */}
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[80%] h-20 bg-[#729BA3] blur-[100px] opacity-30 pointer-events-none"></div>
        </div>

      </div>
    </section>
  );
};

export default Hero;