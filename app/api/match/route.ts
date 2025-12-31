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
    `${process.env.AZURE_LANGUAGE_ENDPOINT}/language/:analyze-text?api-version=2023-04-01`,
    {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": process.env.AZURE_LANGUAGE_KEY!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        kind: "KeyPhraseExtraction",
        analysisInput: {
          documents: [
            {
              id: "1",
              language: "en",
              text,
            },
          ],
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Azure AI Language request failed");
  }

  const data = await response.json();
  return data.results.documents[0]?.keyPhrases || [];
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
    throw new Error(errorText);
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

    if (text && (!skills || skills.length === 0)) {
      skills = await extractSkills(text);
    }

    if (!skills || skills.length === 0) {
      return NextResponse.json(
        { error: "Provide 'text' to analyze or 'skills' array directly." },
        { status: 400 }
      );
    }

    const results = await searchOpportunities(skills);

    const ranked = results
      .map((job: JobDocument): ScoredJob => {
        const jobSkills = Array.isArray(job.skills) ? job.skills : [];

        const overlap = jobSkills.filter((s: string) =>
          skills.includes(s)
        ).length;

        const totalSkills = jobSkills.length > 0 ? jobSkills.length : 1;

        return {
          ...job,
          matchScore: Math.round((overlap / totalSkills) * 100),
        };
      })
      .sort((a: ScoredJob, b: ScoredJob) => b.matchScore - a.matchScore);

    // Final response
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
