const SKILL_KEYWORDS = [
  "python",
  "java",
  "javascript",
  "react",
  "next.js",
  "node",
  "sql",
  "postgresql",
  "mongodb",
  "azure",
  "aws",
  "docker",
  "kubernetes",
  "git",
  "machine learning",
  "data analysis",
  "fastapi",
];

export function extractSkills(text: string): string[] {
  const lower = text.toLowerCase();

  return SKILL_KEYWORDS.filter((skill) =>
    lower.includes(skill)
  );
}
