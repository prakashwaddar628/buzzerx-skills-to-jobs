export default function Features() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-6">
          Courses don’t get you jobs.
        </h2>

        <p className="text-base text-[#5F6F73] max-w-2xl mx-auto mb-16">
          We fix the last-mile gap between learning and hiring using AI-powered skill validation.
        </p>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="p-8 rounded-2xl border bg-gray-50">
            <h3 className="font-bold text-xl mb-3 text-slate-900">Live Skill Graph</h3>
            <p className="text-base text-[#5F6F73]">
              Your skills evolve as you complete tasks and projects — not static resumes.
            </p>
          </div>

          <div className="p-8 rounded-2xl border bg-gray-50">
            <h3 className="font-bold text-xl mb-3 text-slate-900">AI Roadmaps</h3>
            <p className="text-base text-[#5F6F73]">
              Personalized learning paths aligned with real job requirements.
            </p>
          </div>

          <div className="p-8 rounded-2xl border bg-gray-50">
            <h3 className="font-bold text-xl mb-3 text-slate-900">Skill-Based Hiring</h3>
            <p className="text-base text-[#5F6F73]">
              Employers discover candidates based on proven capability, not college names.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
