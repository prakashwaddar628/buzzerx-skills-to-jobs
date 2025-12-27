export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-black text-gray-900 mb-6">
          Courses don’t get you jobs.
        </h2>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-16">
          We fix the last-mile gap between learning and hiring using AI-powered skill validation.
        </p>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="p-8 rounded-2xl border bg-gray-50">
            <h3 className="font-bold text-xl mb-3">Live Skill Graph</h3>
            <p className="text-gray-600">
              Your skills evolve as you complete tasks and projects — not static resumes.
            </p>
          </div>

          <div className="p-8 rounded-2xl border bg-gray-50">
            <h3 className="font-bold text-xl mb-3">AI Roadmaps</h3>
            <p className="text-gray-600">
              Personalized learning paths aligned with real job requirements.
            </p>
          </div>

          <div className="p-8 rounded-2xl border bg-gray-50">
            <h3 className="font-bold text-xl mb-3">Skill-Based Hiring</h3>
            <p className="text-gray-600">
              Employers discover candidates based on proven capability, not college names.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
