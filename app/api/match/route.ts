import { NextRequest, NextResponse } from "next/server";

interface JobDocument {
  skills?: string[];
  [key: string]: unknown;
}

interface ScoredJob extends JobDocument {
  matchScore: number;
}

/* ---------------------------
   Azure AI Language
---------------------------- */
async function extractSkills(text: string): Promise<string[]> {
  const response = await fetch(
    `${process.env.AZURE_LANGUAGE_ENDPOINT}/text/analytics/v3.1/keyPhrases`,
    {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": process.env.AZURE_LANGUAGE_KEY!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        documents: [
          {
            id: "1",
            language: "en",
            text,
          },
        ],
      }),
    }
  );

  if (!response.ok) {
    const err = await response.text();
    console.error("Azure AI Language error:", err);
    throw new Error("Azure AI Language request failed");
  }

  const data = await response.json();

  return (
    data.documents?.[0]?.keyPhrases?.map((p: string) => p.toLowerCase()) || []
  );
}

/* ---------------------------
   Azure AI Search
---------------------------- */
async function searchOpportunities(skills: string[]): Promise<JobDocument[]> {
  const query = skills.join(" ");

  const response = await fetch(
    `${process.env.AZURE_SEARCH_ENDPOINT}/indexes/${process.env.AZURE_SEARCH_INDEX}/docs/search?api-version=2023-11-01`,
    {
      method: "POST",
      headers: {
        "api-key": process.env.AZURE_SEARCH_KEY!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        search: query,
        searchFields: "skills,description",
        top: 5,
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Azure Search Error:", errorText);
    throw new Error("Azure Search failed");
  }

  const data = await response.json();
  return data.value;
}

/* ---------------------------
   Unified POST Handler
---------------------------- */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text } = body;
    let { skills } = body;

    // Normalize skills
    if (Array.isArray(skills)) {
      skills = skills.map((s: string) => s.toLowerCase());
    }

    if (text && (!skills || skills.length === 0)) {
      skills = await extractSkills(text);
    }

    if (!skills || skills.length === 0) {
      return NextResponse.json(
        { error: "Provide 'text' or 'skills' array" },
        { status: 400 }
      );
    }

    const results = await searchOpportunities(skills);

    // STEP D5 — Ranking & Scoring
    const ranked = results
      .map((job: JobDocument): ScoredJob => {
        const jobSkills = Array.isArray(job.skills)
          ? job.skills.map((s) => s.toLowerCase())
          : [];
        const matchedSkills = jobSkills.filter((s) => skills.includes(s));

        const missingSkills = jobSkills.filter((s) => !skills.includes(s));

        return {
          ...job,
          requiredSkills: jobSkills,
          matchedSkills,
          missingSkills,
          matchScore: Math.round(
            (matchedSkills.length / (jobSkills.length || 1)) * 100
          ),
        };
      })
      .sort((a, b) => b.matchScore - a.matchScore);

    return NextResponse.json({
      extractedSkills: skills,
      matches: ranked,
    });
  } catch (error) {
    console.error("Match API Error:", error);
    return NextResponse.json(
      { error: "Failed to match opportunities" },
      { status: 500 }
    );
  }
}
