import { getAuthUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/landing/Footer";
import Link from "next/link";
import { FaRocket, FaMap, FaBriefcase, FaUserCircle } from "react-icons/fa";

export default async function DashboardPage() {
  // 1. Server-Side Auth Check
  // Since this is a Server Component, we can check cookies directly!
  const user = await getAuthUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#F7EFE7] flex flex-col">
      <AppNavbar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-[#1B3A4B] text-white rounded-3xl p-8 shadow-xl mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Welcome back, {user.email.split("@")[0]}! 👋
            </h1>
            <p className="text-[#D1B18B] text-lg opacity-90">
              Your AI Career Architect is ready. What&#39;s our focus today?
            </p>
          </div>
          <div className="mt-6 md:mt-0 bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10 flex items-center gap-4">
            <div className="w-12 h-12 bg-[#D1B18B] rounded-full flex items-center justify-center text-[#1B3A4B] font-bold text-xl">
              {user.email.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-xs text-gray-300 uppercase tracking-wider">Current Role</p>
              <p className="font-bold capitalize">{user.role || "Aspiring Developer"}</p>
            </div>
          </div>
        </div>

        {/* Action Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Analyze */}
          <Link href="/analyze" className="group">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#1B3A4B]/5 hover:shadow-xl hover:-translate-y-1 transition-all h-full flex flex-col">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FaRocket className="text-2xl text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-[#1B3A4B] mb-3">Analyze Resume</h2>
              <p className="text-[#2E5A74] mb-6 flex-grow">
                Upload your latest PDF and compare it against industry standards to find skill gaps.
              </p>
              <span className="text-blue-600 font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                Start Analysis &rarr;
              </span>
            </div>
          </Link>

          {/* Card 2: Roadmap */}
          <Link href="/roadmap" className="group">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#1B3A4B]/5 hover:shadow-xl hover:-translate-y-1 transition-all h-full flex flex-col">
              <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FaMap className="text-2xl text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-[#1B3A4B] mb-3">My Roadmap</h2>
              <p className="text-[#2E5A74] mb-6 flex-grow">
                Track your progress on the 4-week generated plan. Mark tasks as complete.
              </p>
              <span className="text-green-600 font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                View Path &rarr;
              </span>
            </div>
          </Link>

          {/* Card 3: Jobs */}
          <Link href="/match" className="group">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#1B3A4B]/5 hover:shadow-xl hover:-translate-y-1 transition-all h-full flex flex-col">
              <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FaBriefcase className="text-2xl text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-[#1B3A4B] mb-3">Job Match</h2>
              <p className="text-[#2E5A74] mb-6 flex-grow">
                Find opportunities that perfectly match your current skill set using AI ranking.
              </p>
              <span className="text-purple-600 font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                Find Jobs &rarr;
              </span>
            </div>
          </Link>

        </div>

        {/* Quick Stats (Static Demo Data) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#1B3A4B] text-white p-6 rounded-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold opacity-80 mb-1">Profile Strength</h3>
              <div className="text-4xl font-bold mb-2">Intermediate</div>
              <p className="text-sm opacity-60">You are in the top 40% of candidates.</p>
            </div>
            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-4 translate-y-4">
              <FaUserCircle className="text-9xl" />
            </div>
          </div>

          <div className="bg-[#D1B18B] text-[#1B3A4B] p-6 rounded-2xl relative overflow-hidden">
             <div className="relative z-10">
              <h3 className="font-bold opacity-80 mb-1">Active Applications</h3>
              <div className="text-4xl font-bold mb-2">0</div>
              <p className="text-sm opacity-60">Start applying to jobs today!</p>
            </div>
             <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-4 translate-y-4">
              <FaBriefcase className="text-9xl" />
            </div>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}