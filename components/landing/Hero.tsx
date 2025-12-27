import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

export default function Hero() {
  return (
    <section className="relative min-h-[87.2vh] flex items-center justify-center bg-purple-200">
      <div className="max-w-5xl mx-auto text-center px-6">
        <h1 className="text-6xl font-black tracking-tighter mb-6">
          The cheat code for your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600">
            dev career
          </span>
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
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
            className="flex items-center gap-2 px-8 py-4 rounded-full border bg-white"
          >
            View Demo <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}