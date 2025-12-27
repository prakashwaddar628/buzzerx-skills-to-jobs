import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative py-32 bg-slate-950 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 flex justify-center">
        <div className="h-[400px] w-[400px] bg-indigo-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur p-14 text-center shadow-2xl">
          
          <p className="text-xs uppercase tracking-widest text-slate-400 mb-4">
            Ready to become job-ready?
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6 leading-tight">
            Turn learning into <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-blue-500">
              real career outcomes
            </span>
          </h2>

          <p className="text-base text-[#5F6F73] max-w-2xl mx-auto mb-10">
            DevPath uses Microsoft Azure AI to validate skills, guide learning,
            and connect students with real internships and jobs.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/signup"
              className="px-10 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold text-base hover:opacity-90 transition"
            >
              Get Early Access
            </Link>

            <Link
              href="/roadmap"
              className="px-10 py-4 rounded-full border border-slate-700 text-slate-200 font-bold text-base hover:bg-slate-800 transition"
            >
              View Demo
            </Link>
          </div>

            <p className="mt-10 text-base text-[#5F6F73]">
              Built for Imagine Cup • Powered by Microsoft Azure
            </p>
        </div>
      </div>
    </section>
  );
}
