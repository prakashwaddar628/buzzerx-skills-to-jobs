import Link from "next/link";

export default function Hero() {
  return (
    <section className="pt-32 pb-28">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT: TEXT */}
        <div>
          <p className="text-xs uppercase tracking-widest text-[#729BA3] mb-6">
            AI-powered skills-to-jobs platform
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Build skills that <br />
            actually get you hired
          </h1>

          <p className="text-base text-[#5F6F73] max-w-xl mb-10">
            DevPath uses Microsoft Azure AI to analyze your skills, guide
            focused learning, and connect you with internships and jobs based
            on real capability — not resumes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/signup"
              className="px-8 py-3 rounded-md bg-[#2E5A74] text-white font-medium hover:opacity-90 transition"
            >
              Get Early Access
            </Link>

            <Link
              href="/roadmap"
              className="px-8 py-3 rounded-md border border-[#2E5A74] text-[#2E5A74] font-medium hover:bg-[#2E5A74]/5 transition"
            >
              View Demo
            </Link>
          </div>

          <p className="mt-8 text-sm text-[#5F6F73]">
            Built for Imagine Cup • Powered by Microsoft Azure
          </p>
        </div>

        {/* RIGHT: VISUAL */}
        <div className="bg-white rounded-2xl h-[420px] border border-[#729BA3]/20 shadow-sm flex items-center justify-center text-[#5F6F73] text-sm">
          Product UI preview
        </div>
      </div>
    </section>
  );
}