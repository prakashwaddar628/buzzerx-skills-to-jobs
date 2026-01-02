

const SocialProof = () => {
  return (
    <section className="py-10 bg-[#152e3c] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-[#F7EFE7]/40 text-sm font-semibold uppercase tracking-widest mb-6">
          Built using modern AI infrastructure
        </p>
        <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
           {/* Replace texts with SVGs for Azure, OpenAI, Next.js, Vercel, Tailwind */}
           <span className="text-xl font-bold text-white">Microsoft Azure</span>
           <span className="text-xl font-bold text-white">OpenAI</span>
           <span className="text-xl font-bold text-white">Next.js 15</span>
           {/* <span className="text-xl font-bold text-white">Gemini 2.5</span> */}
           <span className="text-xl font-bold text-white">TypeScript</span>
        </div>
      </div>
    </section>
  )
}

export default SocialProof;