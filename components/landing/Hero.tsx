import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

export default function Hero() {
  return (
   <section className="relative min-h-[87.2vh] flex items-center justify-center overflow-hidden bg-slate-50">
      <div className="max-w-5xl mx-auto text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-slate-900">
          The cheat code for your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">
            dev career
          </span>
        </h1>

        <p className="text-base text-[#5F6F73] max-w-2xl mx-auto mb-10">
          AI-powered skill analysis, personalized roadmaps, and real internships.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/signup"
            className="px-8 py-4 rounded-full bg-gray-900 text-white font-bold"
          >
            Start Analysis
          </Link>

          <Link
            href="/roadmap"
            className="flex items-center gap-2 px-8 py-4 rounded-full border bg-white text-slate-700"
          >
            View Demo <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}