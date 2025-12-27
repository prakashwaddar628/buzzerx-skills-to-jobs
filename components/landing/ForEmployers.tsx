export default function ForEmployers() {
  return (
    <section id="employers" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <div className="rounded-2xl border bg-white p-10 text-center order-2 md:order-1">
          <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">
            Skill-first hiring
          </p>
          <p className="text-slate-700">
            Hire based on proven capability, not resumes.
          </p>
        </div>

        <div className="order-1 md:order-2">
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-6">
            Hire talent that’s already assessed
          </h2>
          <p className="text-base text-[#5F6F73] mb-8">
            Discover candidates who have already demonstrated the exact skills
            your role requires.
          </p>

          <ul className="space-y-4 text-base text-[#5F6F73]">
            <li>✔ Skill-verified candidate pool</li>
            <li>✔ Role-specific matching using Azure AI</li>
            <li>✔ Faster internship & junior hiring</li>
            <li>✔ Access to tier-2 & tier-3 talent</li>
          </ul>
        </div>

      </div>
    </section>
  );
}
