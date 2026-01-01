"use client";

import { useEffect, useState, use } from "react";
import AppNavbar from "@/components/AppNavbar";
import Footer from "@/components/landing/Footer";
import Link from "next/link";
import { FaArrowLeft, FaMapMarkerAlt, FaBuilding, FaCheckCircle, FaPaperPlane } from "react-icons/fa";
import { toast } from "react-toastify";

// Define Job Interface (matches your DB)
interface JobDetails {
  id: string;
  title: string;
  company: string;
  description: string;
  location: string;
  skills: string[];
}

export default function JobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap params using React.use() in Next.js 15
  const { id } = use(params);
  
  const [job, setJob] = useState<JobDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchJob() {
      try {
        const res = await fetch(`/api/jobs/${id}`);
        if (!res.ok) throw new Error("Job not found");
        const data = await res.json();
        setJob(data);
      } catch (err) {
        toast.error("Could not load job details.");
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchJob();
  }, [id]);

  const getAvatarColor = (name: string) => {
    const colors = ["#1B3A4B", "#729BA3", "#D1B18B", "#E76F51", "#264653"];
    return colors[name.length % colors.length];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7EFE7] flex items-center justify-center">
         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1B3A4B]"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-[#F7EFE7] flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-[#1B3A4B] mb-4">Job Not Found</h2>
        <Link href="/match" className="text-[#729BA3] hover:underline">← Back to Matches</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7EFE7] flex flex-col">
      <AppNavbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-10">
        
        {/* Back Button */}
        <Link 
          href="/match" 
          className="inline-flex items-center gap-2 text-[#2E5A74] hover:text-[#1B3A4B] font-semibold mb-6 transition-colors"
        >
          <FaArrowLeft size={14} /> Back to Matches
        </Link>

        <div className="bg-white rounded-3xl shadow-xl shadow-[#1B3A4B]/5 overflow-hidden border border-[#D1B18B]/20">
          
          {/* Header Banner */}
          <div className="bg-[#1B3A4B] p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center relative z-10">
              <div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold bg-white text-[#1B3A4B] shadow-lg"
                style={{ color: getAvatarColor(job.company) }}
              >
                {job.company.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{job.title}</h1>
                <div className="flex flex-wrap gap-4 text-white/80 text-sm font-medium">
                  <span className="flex items-center gap-1.5">
                    <FaBuilding /> {job.company}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaMapMarkerAlt /> {job.location || "Remote"}
                  </span>
                </div>
              </div>
              
              <button 
                onClick={() => toast.success("Application started! (Demo)")}
                className="bg-[#D1B18B] hover:bg-[#c4a076] text-[#1B3A4B] px-8 py-3 rounded-xl font-bold shadow-lg transform hover:-translate-y-0.5 transition-all flex items-center gap-2"
              >
                <FaPaperPlane /> Apply Now
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-8 md:p-10 space-y-8">
            
            {/* Skills */}
            <div>
              <h3 className="text-lg font-bold text-[#1B3A4B] mb-4 flex items-center gap-2">
                <FaCheckCircle className="text-[#729BA3]" /> Required Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {(job.skills || []).map((skill) => (
                  <span 
                    key={skill} 
                    className="bg-[#F7EFE7] text-[#1B3A4B] px-4 py-2 rounded-lg font-semibold text-sm border border-[#1B3A4B]/5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <hr className="border-[#1B3A4B]/10" />

            {/* Description */}
            <div>
              <h3 className="text-lg font-bold text-[#1B3A4B] mb-4">About the Role</h3>
              <div className="prose prose-slate max-w-none text-[#2E5A74] leading-relaxed whitespace-pre-line">
                {job.description}
              </div>
            </div>

          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}