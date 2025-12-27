export default function ForEmployers() {
  return (
    <section id="employers" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Visual placeholder */}
        <div className="bg-[#F7EFE7] rounded-xl h-72 shadow-sm border border-[#729BA3]/20" />

        {/* Text */}
        <div>
          <p className="text-xs uppercase tracking-widest text-[#729BA3] mb-4">
            For Employers
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold mb-6">
            Hire talent that’s already assessed
          </h2>

          <p className="text-base text-[#5F6F73] mb-6">
            Skip resume screening. Discover candidates who have already
            demonstrated the exact skills your role requires.
          </p>

          <ul className="space-y-3 text-base text-[#5F6F73]">
            <li>• Skill-verified candidate pool</li>
            <li>• Role-specific matching using Azure AI</li>
            <li>• Faster internship & junior hiring</li>
            <li>• Access to tier-2 & tier-3 talent</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
