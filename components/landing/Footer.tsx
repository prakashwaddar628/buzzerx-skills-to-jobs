import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    // FIX: Added 'relative z-50' to ensure Footer sits ON TOP of any previous section's background effects
    <footer className="relative z-50 bg-[#1B3A4B] text-[#F7EFE7] border-t border-[#F7EFE7]/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          
          <div className="col-span-2 md:col-span-1">
            <span className="text-2xl font-bold text-white tracking-tight block mb-4">
              DevPath
            </span>
            <p className="text-sm text-[#F7EFE7]/60 leading-relaxed">
              Transforming tier-2 & tier-3 students into industry-ready professionals through AI-verified skills.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-[#F7EFE7]/70">
              {/* FIX: Wired to actual pages */}
              <li><Link href="/analyze" className="hover:text-[#D1B18B] transition-colors cursor-pointer">Demo</Link></li>
              <li><Link href="/signup" className="hover:text-[#D1B18B] transition-colors cursor-pointer">Get Started</Link></li>
              <li><Link href="/roadmap" className="hover:text-[#D1B18B] transition-colors cursor-pointer">Roadmap</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-[#F7EFE7]/70">
              <li><Link href="#" className="hover:text-[#D1B18B] transition-colors cursor-pointer">About</Link></li>
              <li><Link href="#" className="hover:text-[#D1B18B] transition-colors cursor-pointer">Careers</Link></li>
              <li><Link href="#" className="hover:text-[#D1B18B] transition-colors cursor-pointer">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Built With</h4>
            <ul className="space-y-2 text-sm text-[#F7EFE7]/70">
              <li>Microsoft Azure</li>
              <li>Azure OpenAI</li>
              <li>Azure AI Search</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-[#F7EFE7]/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-[#F7EFE7]/40">
          <p>© 2025 BuzzerX • Built for Imagine Cup</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             {/* FIX: External links with cursor-pointer */}
             <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#D1B18B] transition-colors cursor-pointer">Twitter</a>
             <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#D1B18B] transition-colors cursor-pointer">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;