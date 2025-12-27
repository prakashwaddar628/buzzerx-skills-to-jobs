export default function ForStudents() {
  return (
    <section id="students" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-6">
            Built for students who want real jobs
          </h2>
          <p className="text-base text-[#5F6F73] mb-8">
            Stop guessing what to learn. DevPath turns your effort into verified
            skills that companies actually trust.
          </p>

          <ul className="space-y-4 text-base text-[#5F6F73]">
            <li>✔ Personalized AI learning roadmap</li>
            <li>✔ Skill graph instead of static resume</li>
            <li>✔ Projects aligned with real roles</li>
            <li>✔ Visibility to hiring companies</li>
          </ul>
        </div>

        <div className="rounded-2xl border bg-white p-10 text-center">
          <p className="text-xs uppercase tracking-widest text-slate-400 mb-3">
            Outcome-driven learning
          </p>
          <p className="text-base text-[#5F6F73]">
            Learn → Practice → Validate → Get hired
          </p>
        </div>

      </div>
    </section>
  );
}
