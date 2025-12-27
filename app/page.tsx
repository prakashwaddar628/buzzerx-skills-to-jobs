import ForStudents from "@/components/landing/ForStudents";
import ForEmployers from "@/components/landing/ForEmployers";
import CTA from "@/components/landing/CTA";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

export default function Home() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative min-h-[87.2vh] flex items-center justify-center overflow-hidden bg-purple-200">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <h1 className="text-6xl md:text-6xl font-black tracking-tighter text-gray-900 mb-6 leading-[1.1]">
            The cheat code <br className="hidden md:block" />
            for your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600">
              dev career
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Stop watching tutorials. We analyze your skills, build your custom
            roadmap, and match you with internships that actually fit.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link
              href="/signup"
              className="group relative w-full sm:w-auto px-8 py-4 rounded-full bg-gray-900 text-white font-bold text-lg shadow-2xl shadow-violet-500/20 hover:shadow-violet-500/50 hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative">Start Analysis</span>
            </Link>

            <Link
              href="/roadmap"
              className="group w-full sm:w-auto px-8 py-4 rounded-full bg-white text-gray-700 border border-gray-200 font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
            >
              View Demo
              <FaArrowRight className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
            </Link>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-200/60 w-full max-w-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
              Trusted by students from
            </p>
            <div className="flex justify-between items-center opacity-60 grayscale hover:grayscale-0 transition-all">
              <span className="font-black text-gray-800 text-lg">IIT</span>
              <span className="font-black text-gray-800 text-lg">BITS</span>
              <span className="font-black text-gray-800 text-lg">VIT</span>
              <span className="font-black text-gray-800 text-lg">SRM</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-6">
            Courses don’t lead to jobs.
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-16">
            We close the last-mile gap between learning and hiring using AI.
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-8 rounded-2xl border bg-gray-50">
              <h3 className="font-bold text-xl mb-3">Live Skill Graph</h3>
              <p className="text-gray-600">
                Your skills evolve based on real tasks and projects — not resumes.
              </p>
            </div>
            <div className="p-8 rounded-2xl border bg-gray-50">
              <h3 className="font-bold text-xl mb-3">AI Roadmaps</h3>
              <p className="text-gray-600">
                Personalized learning paths mapped to real job requirements.
              </p>
            </div>
            <div className="p-8 rounded-2xl border bg-gray-50">
              <h3 className="font-bold text-xl mb-3">Skill-Based Hiring</h3>
              <p className="text-gray-600">
                Employers hire based on capability, not college names.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= AZURE TRUST STRIP ================= */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">
            Built on Microsoft Azure
          </p>
          <p className="text-gray-600 max-w-3xl mx-auto">
            DevPath uses Azure OpenAI for intelligent skill analysis, Azure AI
            Search for semantic talent matching, and Azure App Services for secure,
            scalable deployment.
          </p>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-black text-center mb-16">
            How it works
          </h2>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="font-bold mb-2">1. Choose a role</h3>
              <p className="text-gray-600">Backend, data, frontend & more</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">2. Skill analysis</h3>
              <p className="text-gray-600">AI builds your skill graph</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">3. Practice & projects</h3>
              <p className="text-gray-600">Tasks aligned to jobs</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">4. Get hired</h3>
              <p className="text-gray-600">Matched with real opportunities</p>
            </div>
          </div>
        </div>
      </section>
      <ForStudents />
      <ForEmployers />
      <CTA />


      {/* ================= CTA ================= */}
      <section className="py-24 bg-gray-900 text-white text-center">
        <h2 className="text-4xl font-black mb-6">
          Build skills that actually get hired
        </h2>
        <p className="text-gray-400 mb-10">
          Powered by Microsoft Azure AI
        </p>

        <Link
          href="/signup"
          className="inline-block px-10 py-4 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 font-bold text-lg hover:opacity-90 transition"
        >
          Get Early Access
        </Link>
      </section>
    </>
  );
}
