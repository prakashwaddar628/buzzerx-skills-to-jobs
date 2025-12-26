import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

export default function Home() {
  return (
    <div
      className="relative min-h-[87.2vh] flex items-center 
    justify-center overflow-hidden bg-purple-200"
    >
      {/* --- HERO CONTENT --- */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Main Headline */}
        <h1 className="text-6xl md:text-6xl font-black tracking-tighter text-gray-900 mb-6 leading-[1.1]">
          The cheat code <br className="hidden md:block" />
          for your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600">
            dev career
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
          Stop watching tutorials. We analyze your skills, build your custom
          roadmap, and match you with internships that actually fit.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            href="/signup"
            className="group relative w-full sm:w-auto px-8 py-4 rounded-full bg-gray-900 text-white font-bold text-lg shadow-2xl shadow-violet-500/20 hover:shadow-violet-500/50 hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-3 overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-violet-600 to-fuchsia-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center gap-2">
              Start Analysis
            </span>
          </Link>

          <Link
            href="/roadmap"
            className="group w-full sm:w-auto px-8 py-4 rounded-full bg-white text-gray-700 border border-gray-200 font-bold text-lg hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-2"
          >
            View Demo
            <FaArrowRight className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
          </Link>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200/60 w-full max-w-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
            Trusted by students from
          </p>
          <div className="flex justify-between items-center 
          opacity-60 grayscale hover:grayscale-0 transition-all duration-5">
            <span className="font-black text-gray-800 text-lg">IIT</span>
            <span className="font-black text-gray-800 text-lg">BITS</span>
            <span className="font-black text-gray-800 text-lg">VIT</span>
            <span className="font-black text-gray-800 text-lg">SRM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
