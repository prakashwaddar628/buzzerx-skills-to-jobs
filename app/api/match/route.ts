import { NextRequest, NextResponse } from "next/server";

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
async function searchOpportunities(skills: string[]) {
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
        top: 5,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Azure AI Search request failed");
  }

  const data = await response.json();
  return data.value;
}

/* ---------------------------
   POST /api/match
---------------------------- */
export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json(
        { error: "Text input is required" },
        { status: 400 }
      );
    }

    const skills = await extractSkills(text);
    const results = await searchOpportunities(skills);

    return NextResponse.json({
      extractedSkills: skills,
      matches: results,
    });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to match opportunities" },
      { status: 500 }
    );
  }
}
