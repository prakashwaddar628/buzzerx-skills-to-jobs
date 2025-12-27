import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="font-black text-xl tracking-tight">
          DevPath
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          <Link href="/roadmap" className="hover:text-gray-900">
            Demo
          </Link>
          <Link href="/about" className="hover:text-gray-900">
            About
          </Link>
          <Link href="/contact" className="hover:text-gray-900">
            Contact
          </Link>
        </div>

        {/* CTA */}
        <Link
          href="/signup"
          className="px-5 py-2 rounded-full bg-gray-900 text-white text-sm font-bold hover:bg-gray-800 transition"
        >
          Get Started
        </Link>
      </nav>
    </header>
  );
}
