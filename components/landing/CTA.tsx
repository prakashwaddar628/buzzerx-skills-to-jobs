import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        
        <h2 className="text-4xl md:text-5xl font-black mb-6 text-slate-900">
          Build skills that actually get you hired
        </h2>

        <p className="text-slate-700 max-w-2xl mx-auto mb-10 text-lg">
          DevPath uses Microsoft Azure AI to turn learning into verified skills
          and connect students with real internships and jobs.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/signup"
            className="px-10 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 font-bold text-lg hover:opacity-90 transition text-white"
          >
            Get Early Access
          </Link>

          <Link
            href="/roadmap"
            className="px-10 py-4 rounded-full border border-slate-300 text-slate-700 font-bold text-lg hover:bg-slate-100 transition"
          >
            View Demo
          </Link>
        </div>

        <p className="mt-10 text-sm text-slate-400">
          Built for Imagine Cup • Powered by Microsoft Azure
        </p>
      </div>
    </section>
  );
}
