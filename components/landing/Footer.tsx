import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            <h3 className="text-white font-black text-xl mb-4">DevPath</h3>
              <p className="text-base text-[#5F6F73] leading-relaxed">
                AI-first skills-to-jobs platform helping students from tier-2 & tier-3
                cities become job-ready.
              </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-base text-[#5F6F73]">
              <li><Link href="/roadmap" className="hover:text-white">Demo</Link></li>
              <li><Link href="/signup" className="hover:text-white">Get Started</Link></li>
              <li><Link href="#" className="hover:text-white">Pricing</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-base text-[#5F6F73]">
              <li><Link href="#" className="hover:text-white">About</Link></li>
              <li><Link href="#" className="hover:text-white">Careers</Link></li>
              <li><Link href="#" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Microsoft */}
          <div>
            <h4 className="text-white font-bold mb-4">Built With</h4>
            <p className="text-base text-[#5F6F73]">
              Microsoft Azure<br />
              Azure OpenAI<br />
              Azure AI Search
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 text-xs text-[#5F6F73] text-center">
          © {new Date().getFullYear()} BuzzerX • Built for Imagine Cup
        </div>
      </div>
    </footer>
  );
}
