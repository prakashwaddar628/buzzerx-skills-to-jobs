import { extractSkillsWithAI } from "./aiSkillExtractor";
import { extractSkills } from "./skillExtractor";

export async function hybridExtractSkills(text: string) {
  /*
    We use Azure AI Language to extract semantic key phrases from resumes, then combine it with deterministic skill matching. This hybrid approach gives us accuracy, explainability, and scalability. 
    */
  const ruleSkills = extractSkills(text);
  const aiSkills = await extractSkillsWithAI(text);

  return Array.from(new Set([...ruleSkills, ...aiSkills]));
}
