export interface Week {
  id: number;
  title: string;
  desc: string;
  tasks: string[];
}

export interface RoadmapRole {
  title: string;
  weeks: Week[];
}

export const roadmapData: Record<string, RoadmapRole> = {
  "Junior Backend Developer": {
    title: "Backend Mastery Path",
    weeks: [
      {
        id: 1,
        title: "Testing & Code Quality",
        desc: "Mastering PyTest and writing robust unit tests.",
        tasks: [
          "Setup PyTest environment",
          "Write first unit test for API endpoints",
          "Learn Mocking and Fixtures",
          "Integrate coverage reports",
        ],
      },
      {
        id: 2,
        title: "Containerization",
        desc: "Packaging your application with Docker.",
        tasks: [],
      },
      {
        id: 3,
        title: "Serverless on AWS",
        desc: "Deploying functions to the cloud.",
        tasks: [],
      },
      {
        id: 4,
        title: "CI/CD Pipeline",
        desc: "Automating the deployment process.",
        tasks: [],
      },
    ],
  },
  "Frontend Developer": {
    title: "Modern Frontend Path",
    weeks: [
      {
        id: 1,
        title: "Advanced React Patterns",
        desc: "Hooks, Context API, and Performance Optimization.",
        tasks: [
          "Master useMemo and useCallback",
          "Implement Global State with Context",
          "Build a Custom Hook",
        ],
      },
      {
        id: 2,
        title: "TypeScript Integration",
        desc: "Adding type safety to your codebase.",
        tasks: [],
      },
      {
        id: 3,
        title: "Next.js & SSR",
        desc: "Server-side rendering and static site generation.",
        tasks: [],
      },
      {
        id: 4,
        title: "Testing & Accessibility",
        desc: "Jest, React Testing Library, and WCAG compliance.",
        tasks: [],
      },
    ],
  },
  "Data Scientist": {
    title: "Data Science to Production",
    weeks: [
      {
        id: 1,
        title: "Advanced Data Manipulation",
        desc: "Pandas optimization and complex SQL queries.",
        tasks: [
          "Optimize Pandas DataFrames",
          "Write Window Functions in SQL",
          "Clean a messy dataset",
        ],
      },
      {
        id: 2,
        title: "Machine Learning Pipelines",
        desc: "Building reproducible ML workflows.",
        tasks: [],
      },
      {
        id: 3,
        title: "Model Deployment",
        desc: "Serving models via Flask/FastAPI.",
        tasks: [],
      },
      {
        id: 4,
        title: "Deep Learning Basics",
        desc: "Introduction to Neural Networks with PyTorch.",
        tasks: [],
      },
    ],
  },
};