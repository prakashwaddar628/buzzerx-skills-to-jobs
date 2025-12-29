import { NextResponse } from "next/server";

// Define the shape of the document in your Azure Index
type AzureSearchDoc = {
  id: string;
  title: string;
  company: string;
  description: string;
  requiredSkills: string[];
  "@search.score": number;
};

export async function POST(req: Request) {
  try {
    const { skills } = await req.json();

    // 1. Validation
    if (!skills || !Array.isArray(skills) || skills.length === 0) {
      return NextResponse.json(
        { error: "Skills array is required" },
        { status: 400 }
      );
    }

    if (!process.env.AZURE_SEARCH_ENDPOINT || !process.env.AZURE_SEARCH_KEY || !process.env.AZURE_SEARCH_INDEX) {
        console.error("Azure Search env variables missing");
        return NextResponse.json({ error: "Server Configuration Error" }, { status: 500 });
    }

    // 2. Query Azure AI Search
    // We search for *any* of the skills in the text fields
    const searchText = skills.join(" ");

    const response = await fetch(
      `${process.env.AZURE_SEARCH_ENDPOINT}/indexes/${process.env.AZURE_SEARCH_INDEX}/docs/search?api-version=2023-11-01`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.AZURE_SEARCH_KEY,
        },
        body: JSON.stringify({
          search: searchText,
          // Select only fields we need to save bandwidth
          select: "id, title, company, description, requiredSkills",
          top: 20, // Fetch more candidates initially to rank them locally
        }),
      }
    );

    if (!response.ok) {
        throw new Error(`Azure Search failed: ${response.statusText}`);
    }

    const data = await response.json();
    const docs: AzureSearchDoc[] = data.value || [];

    // 3. Custom Ranking Logic
    const results = docs.map((job) => {
      // Normalize to lowercase for comparison to avoid mismatch like "React" vs "react"
      const normalizedUserSkills = skills.map(s => s.toLowerCase());
      const normalizedJobSkills = (job.requiredSkills || []).map(s => s.toLowerCase());

      const matchedSkills = (job.requiredSkills || []).filter((skill) =>
        normalizedUserSkills.includes(skill.toLowerCase())
      );

      // Avoid division by zero
      const skillMatchPercentage = normalizedJobSkills.length > 0
        ? matchedSkills.length / normalizedJobSkills.length
        : 0;

      // Weighted Score: 
      // 60% Azure Relevance (text match in description/title)
      // 40% Exact Skill Overlap
      const finalScore = (job["@search.score"] * 0.6) + (skillMatchPercentage * 10 * 0.4);

      return {
        id: job.id,
        title: job.title,
        company: job.company,
        description: job.description,
        requiredSkills: job.requiredSkills || [],
        matchedSkills,
        skillMatchPercentage: Math.round(skillMatchPercentage * 100),
        finalScore: Number(finalScore.toFixed(2)),
      };
    });

    // 4. Sort and Slice
    // Sort descending by our custom score
    results.sort((a, b) => b.finalScore - a.finalScore);

    return NextResponse.json({ results: results.slice(0, 10) }); // Return top 10

  } catch (err) {
    console.error("Match API Error:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}