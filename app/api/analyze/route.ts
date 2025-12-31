import { NextRequest, NextResponse } from "next/server";

const ROLE_SKILLS: Record<string, string[]> = {
  "Junior Backend Developer": [
    "Python",
    "FastAPI",
    "SQL",
    "Git",
    "Docker",
    "Testing",
    "Cloud Basics",
  ],
  "Frontend Developer": [
    "JavaScript",
    "React",
    "CSS",
    "Accessibility",
    "TypeScript",
    "Next.js",
  ],
  "Data Scientist": [
    "Python",
    "Pandas",
    "SQL",
    "Statistics",
    "Machine Learning",
    "Model Deployment",
  ],
};

export async function POST(req: NextRequest) {
  const { role, skills } = await req.json();

  if (!role || !skills) {
    return NextResponse.json(
      { error: "Invalid input" },
      { status: 400 }
    );
  }

  const requiredSkills = ROLE_SKILLS[role] || ROLE_SKILLS["Junior Backend Developer"];

  const strengths = requiredSkills.filter((s) =>
    skills.includes(s.toLowerCase())
  );

  const gaps = requiredSkills.filter(
    (s) => !skills.includes(s.toLowerCase())
  );

  const matchScore = Math.round(
    (strengths.length / requiredSkills.length) * 100
  );

  const recommendation =
    matchScore >= 75
      ? "You are close to job-ready. Focus on deployment and real-world projects."
      : "You have a solid base, but structured practice is needed to become job-ready.";

  return NextResponse.json({
    strengths,
    gaps,
    matchScore,
    recommendation,
  });
}
