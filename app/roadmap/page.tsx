"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
}

interface WeekModule {
  id: number;
  title: string;
  description: string;
  status: "completed" | "active" | "locked";
  tasks: Task[];
}

export default function RoadMapPage() {
  const router = useRouter();
  const [weeks, setWeeks] = useState<WeekModule[]>([
    {
      id: 1,
      title: "Week 1: Testing & Code Quality",
      description: "Mastering PyTest and writing robust unit tests.",
      status: "active",
      tasks: [
        { id: "t1-1", title: "Setup PyTest environment", isCompleted: true },
        {
          id: "t1-2",
          title: "Write first unit test for API endpoints",
          isCompleted: false,
        },
        { id: "t1-3", title: "Learn Mocking and Fixtures", isCompleted: false },
      ],
    },
    {
      id: 2,
      title: "Week 2: Containerization",
      description: "Packaging your application with Docker.",
      status: "locked",
      tasks: [
        {
          id: "t2-1",
          title: "Write a Dockerfile for Python app",
          isCompleted: false,
        },
        {
          id: "t2-2",
          title: "Understanding Docker Compose",
          isCompleted: false,
        },
        {
          id: "t2-3",
          title: "Optimizing image size (Multi-stage builds)",
          isCompleted: false,
        },
      ],
    },
    {
      id: 3,
      title: "Week 3: Serverless on AWS",
      description: "Deploying functions to the cloud.",
      status: "locked",
      tasks: [
        { id: "t3-1", title: "Intro to AWS Lambda", isCompleted: false },
        { id: "t3-2", title: "Creating HTTP-triggered Functions", isCompleted: false },
        {
          id: "t3-3",
          title: "Deploying using Azure Functions Core Tools",
          isCompleted: false,
        },
      ],
    },
    {
      id: 4,
      title: "Week 4: CI/CD Pipeline",
      description: "Automating the deployment process.",
      status: "locked",
      tasks: [
        { id: "t4-1", title: "GitHub Actions basics", isCompleted: false },
        {
          id: "t4-2",
          title: "Automate Docker build on push",
          isCompleted: false,
        },
        { id: "t4-3", title: "Final Capstone Submission", isCompleted: false },
      ],
    },
  ]);

  const [expandedWeek, setExpandedWeek] = useState<number | null>(1);

  // --- Logic ---

  const toggleTask = (weekId: number, taskId: string) => {
    setWeeks((prev) =>
      prev.map((week) => {
        if (week.id !== weekId) return week;
        return {
          ...week,
          tasks: week.tasks.map((task) =>
            task.id === taskId
              ? { ...task, isCompleted: !task.isCompleted }
              : task
          ),
        };
      })
    );
  };

  const toggleExpand = (id: number) => {
    setExpandedWeek(expandedWeek === id ? null : id);
  };

  // Calculate Progress
  const totalTasks = weeks.reduce((acc, week) => acc + week.tasks.length, 0);
  const completedTasks = weeks.reduce(
    (acc, week) => acc + week.tasks.filter((t) => t.isCompleted).length,
    0
  );
  const progressPercentage = Math.round((completedTasks / totalTasks) * 100);

  // --- Icons ---
  const LockIcon = () => (
    <svg
      className="w-5 h-5 text-gray-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
      />
    </svg>
  );

  return (
    <div className="max-w-4xl mx-auto p-6 min-h-screen pb-20">
      {/* Header Section */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-gray-50">
          Your Learning Path
        </h1>
        <p className="mt-2 text-gray-200">
          A personalized 4-week roadmap to become a Job-Ready Backend Developer.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8 sticky top-4 z-10">
        <div className="flex justify-between items-end mb-2">
          <div>
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              Total Progress
            </span>
            <div className="text-3xl font-bold text-indigo-600">
              {progressPercentage}%
            </div>
          </div>
          <div className="text-sm text-gray-400">
            {completedTasks} / {totalTasks} Tasks
          </div>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div
            className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Timeline Container */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>

        <div className="space-y-8">
          {weeks.map((week) => {
            const isLocked = week.status === "locked";
            const isExpanded = expandedWeek === week.id;

            return (
              <div key={week.id} className="relative md:pl-20">
                {/* Timeline Dot */}
                <div
                  className={`hidden md:flex absolute left-6 top-6 w-5 h-5 -ml-0.5 rounded-full border-4 border-white ${
                    week.status === "completed"
                      ? "bg-green-500"
                      : isLocked
                      ? "bg-gray-300"
                      : "bg-indigo-600"
                  }`}
                ></div>

                {/* Card */}
                <div
                  className={`bg-white border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isLocked
                      ? "border-gray-100 opacity-75"
                      : "border-gray-200 shadow-md hover:shadow-lg"
                  }`}
                >
                  {/* Card Header */}
                  <button
                    onClick={() => toggleExpand(week.id)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <div>
                      <div className="flex items-center space-x-3 mb-1">
                        <span
                          className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${
                            isLocked
                              ? "bg-gray-100 text-gray-500"
                              : "bg-indigo-100 text-indigo-700"
                          }`}
                        >
                          {isLocked ? "Locked" : "In Progress"}
                        </span>
                        <span className="text-sm text-gray-400 font-medium">
                          Week {week.id}
                        </span>
                      </div>
                      <h3
                        className={`text-xl font-bold ${
                          isLocked ? "text-gray-500" : "text-gray-900"
                        }`}
                      >
                        {week.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {week.description}
                      </p>
                    </div>
                    <div className="ml-4 flex-shrink-0 text-gray-400">
                      {isLocked ? (
                        <LockIcon />
                      ) : (
                        <div
                          className={`transform transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        >
                          <svg
                            className="w-6 h-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                  </button>

                  {/* Tasks List */}
                  <div
                    className={`bg-gray-50 border-t border-gray-100 transition-all duration-300 ease-in-out ${
                      isExpanded && !isLocked
                        ? "max-h-96 opacity-100"
                        : "max-h-0 opacity-0 overflow-hidden"
                    }`}
                  >
                    <div className="p-6 space-y-3">
                      {week.tasks.map((task) => (
                        <label
                          key={task.id}
                          className="flex items-center space-x-3 p-3 bg-white border border-gray-200 rounded-lg cursor-pointer hover:border-indigo-300 transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={task.isCompleted}
                            onChange={() => toggleTask(week.id, task.id)}
                            className="h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                          />
                          <span
                            className={`text-sm font-medium ${
                              task.isCompleted
                                ? "text-gray-400 line-through"
                                : "text-gray-700"
                            }`}
                          >
                            {task.title}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-16 text-center">
        <button
          onClick={() => router.push('/match')}
          className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl shadow-lg text-white bg-indigo-600 hover:bg-indigo-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:-translate-y-1"
        >
          Find Matching Internships
          <svg
            className="ml-3 -mr-1 w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </button>
        <p className="mt-3 text-sm text-gray-500">
          Ready to apply your new skills? Check opportunities now.
        </p>
      </div>

    </div>
  );
}