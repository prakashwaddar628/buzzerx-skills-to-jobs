"use client";

import { useState } from "react";
import { FaCode, FaBriefcase } from "react-icons/fa6";

interface Opportunity {
  id: string;
  type: "internship" | "project";
  title: string;
  subtitle: string;
  location?: string;
  matchScore: number;
  skillsFound: string[];
  skillsMissing?: string[];
  postedTime: string;
  logoColor: string;
}

export default function MatchPage() {
  const [activeTab, setActiveTab] = useState<"internships" | "projects">("internships");

  const opportunities: Opportunity[] = [
    {
      id: "1",
      type: "internship",
      title: "Junior Backend Engineer",
      subtitle: "CloudScale Systems",
      location: "Remote / Bengaluru",
      matchScore: 98,
      skillsFound: ["Python", "FastAPI", "PostgreSQL"],
      postedTime: "2 days ago",
      logoColor: "bg-blue-600",
    },
    {
      id: "2",
      type: "internship",
      title: "API Development Intern",
      subtitle: "FinTech Now",
      location: "Mumbai (Hybrid)",
      matchScore: 85,
      skillsFound: ["Python", "Git"],
      skillsMissing: ["Docker", "Azure Functions"],
      postedTime: "5 hours ago",
      logoColor: "bg-emerald-600",
    },
    {
      id: "3",
      type: "project",
      title: "django-cms-plugin",
      subtitle: "OpenSourceCollective",
      matchScore: 92,
      skillsFound: ["Django", "Python"],
      skillsMissing: ["Unit Testing"],
      postedTime: "Active Issue",
      logoColor: "bg-purple-600",
    },
    {
      id: "4",
      type: "project",
      title: "FastAPI-Boilerplate",
      subtitle: "DevCommunity",
      matchScore: 78,
      skillsFound: ["FastAPI"],
      skillsMissing: ["Docker Compose"],
      postedTime: "Good First Issue",
      logoColor: "bg-orange-500",
    },
  ];

  const filteredItems = opportunities.filter((item) => 
    activeTab === "internships" ? item.type === "internship" : item.type === "project"
  );

  const MapPinIcon = () => (
    <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
  );

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-10 min-h-screen bg-gray-50">
      
      <div className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Recommended for You</h1>
          <p className="mt-2 text-gray-600">
            Based on your skills analysis, these are your best matches.
          </p>
        </div>
        
        <div className="mt-4 md:mt-0 bg-white p-1 rounded-lg border border-gray-200 inline-flex shadow-sm">
          <button
            onClick={() => setActiveTab("internships")}
            className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === "internships"
                ? "bg-indigo-50 text-indigo-700 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <span className="mr-2"><FaBriefcase /></span>
            Internships
          </button>
          <button
            onClick={() => setActiveTab("projects")}
            className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === "projects"
                ? "bg-indigo-50 text-indigo-700 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <span className="mr-2"><FaCode /></span>
            Open Source
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {filteredItems.map((item) => (
          <div 
            key={item.id} 
            className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300 flex flex-col"
          >
            
            <div className="p-6 pb-4">
              <div className="flex justify-between items-start mb-4">
                <div className={`h-12 w-12 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm ${item.logoColor}`}>
                  {item.subtitle.charAt(0)}
                </div>
                
                <div className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                    item.matchScore >= 90 
                    ? "bg-green-100 text-green-700 border-green-200" 
                    : "bg-yellow-50 text-yellow-700 border-yellow-200"
                }`}>
                  {item.matchScore}% Match
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm font-medium text-gray-900 mb-1">{item.subtitle}</p>
              
              {item.location && (
                <div className="flex items-center text-xs text-gray-500 mb-2">
                  <MapPinIcon />
                  {item.location}
                </div>
              )}
              
              <p className="text-xs text-gray-400 mt-2">Posted {item.postedTime}</p>
            </div>

            <div className="border-t border-gray-100"></div>

            <div className="p-6 pt-4 flex-grow">
               <div className="flex flex-wrap gap-2 mb-2">
                  {item.skillsFound.map(skill => (
                    <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded border border-gray-200">
                        {skill}
                    </span>
                  ))}
                  
                  {item.skillsMissing?.map(skill => (
                    <span key={skill} className="px-2 py-1 bg-indigo-50 text-indigo-600 text-xs rounded border border-indigo-100 opacity-70" title="You can learn this here">
                        + {skill}
                    </span>
                  ))}
               </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-b-xl border-t border-gray-100">
                <button className="w-full bg-white border border-gray-300 text-gray-700 font-medium py-2 px-4 rounded-lg hover:bg-indigo-600 hover:text-white hover:border-transparent transition-all shadow-sm">
                    {activeTab === 'internships' ? 'Apply Now' : 'View Repository'}
                </button>
            </div>
          </div>
        ))}

      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20">
            <p className="text-gray-500">No specific matches found yet. Try updating your profile.</p>
        </div>
      )}
    </div>
  );
}