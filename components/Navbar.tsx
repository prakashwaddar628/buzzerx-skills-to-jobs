import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-slate-200">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Brand */}
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-slate-900"
        >
          DevPath
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8 text-base text-[#5F6F73]">
          <a href="#how" className="hover:text-slate-900">How it works</a>
          <a href="#students" className="hover:text-slate-900">Students</a>
          <a href="#employers" className="hover:text-slate-900">Employers</a>
        </div>

        {/* CTA */}
        <Link
          href="/signup"
          className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-base font-bold hover:bg-slate-800 transition"
        >
          Get Started
        </Link>
      </nav>
    </header>
  );
}
