import { languageClient } from "./azureLanguageClient";

const KNOWN_SKILLS = [
  "python",
  "java",
  "javascript",
  "react",
  "next.js",
  "node",
  "sql",
  "postgresql",
  "docker",
  "azure",
  "aws",
  "git",
  "machine learning",
  "data analysis",
  "fastapi",
];

export async function extractSkillsWithAI(text: string): Promise<string[]> {
  if (!text || text.trim() === "") return [];

  try {
    const result = await languageClient.extractKeyPhrases([text]);

    if (!result || result.length === 0 || result[0].error) {
      console.warn(
        "Azure AI extraction failed or returned empty:",
        result[0]?.error
      );
      return [];
    }

    const phrases = result[0].keyPhrases.map((p) => p.toLowerCase());

    return KNOWN_SKILLS.filter((skill) => {
      const escapedSkill = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`\\b${escapedSkill}\\b`, "i");

      return phrases.some((phrase) => regex.test(phrase));
    });
  } catch (error) {
    console.error("Error calling Azure Language Service:", error);
    return [];
  }
}
