import React from 'react';
// If you don't have lucide-react, install it: npm install lucide-react
// Or remove these icons and use simple text placeholders
import { Target, Cpu, CheckCircle, Briefcase } from 'lucide-react'; 

const steps = [
  {
    id: 1,
    title: "Choose a role",
    desc: "Backend, data, frontend & more. Define your path.",
    icon: <Target className="w-8 h-8 text-[#729BA3]" />,
  },
  {
    id: 2,
    title: "Skill analysis",
    desc: "AI builds your specific skill graph based on industry needs.",
    icon: <Cpu className="w-8 h-8 text-[#729BA3]" />,
  },
  {
    id: 3,
    title: "Practice & projects",
    desc: "Complete tasks aligned to real-world job requirements.",
    icon: <CheckCircle className="w-8 h-8 text-[#729BA3]" />,
  },
  {
    id: 4,
    title: "Get hired",
    desc: "Matched with real opportunities based on verified skills.",
    icon: <Briefcase className="w-8 h-8 text-[#729BA3]" />,
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-[#F7EFE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[#729BA3] font-semibold tracking-wide uppercase text-sm mb-2">Process</h2>
          <h3 className="text-4xl font-bold text-[#1B3A4B]">How it works</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div 
              key={step.id} 
              className="group relative bg-white p-8 rounded-3xl shadow-sm border border-[#D1B18B]/20 hover:border-[#729BA3]/50 transition-all hover:shadow-xl hover:shadow-[#1B3A4B]/5 hover:-translate-y-2 cursor-default"
            >
              <div className="absolute top-4 right-6 text-6xl font-black text-[#F7EFE7] group-hover:text-[#D1B18B]/20 transition-colors select-none">
                {step.id}
              </div>
              
              <div className="mb-6 bg-[#F7EFE7] w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-[#1B3A4B] transition-colors duration-300">
                <div className="group-hover:text-white transition-colors duration-300">
                  {step.icon}
                </div>
              </div>

              <h4 className="text-xl font-bold text-[#1B3A4B] mb-3">{step.title}</h4>
              <p className="text-[#2E5A74]/80 leading-relaxed text-sm">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;