import { NextRequest, NextResponse } from "next/server";

/* ---------------- Types ---------------- */
interface AzureSearchJob {
  id: string;
  title?: string;
  company?: string;
  description?: string;
  location?: string;
  skills?: string[]; 
  "@search.score"?: number;
}

interface MatchResult {
  id: string;
  title?: string;
  company?: string;
  description?: string;
  location?: string;
  requiredSkills: string[];
  matchedSkills: string[];
  missingSkills: string[];
  skillMatchPercentage: number;
  finalScore: number;
}

/* ---------------- Azure AI Language ---------------- */
async function extractSkills(text: string): Promise<string[]> {
  const endpoint = process.env.AZURE_LANGUAGE_ENDPOINT;
  const key = process.env.AZURE_LANGUAGE_KEY;

  if (!endpoint || !key) {
    console.log("Extraction skipped: No Language Endpoint/Key");
    return []; 
  }

  try {
    const res = await fetch(
      `${endpoint}/text/analytics/v3.1/keyPhrases`,
      {
        method: "POST",
        headers: {
          "Ocp-Apim-Subscription-Key": key,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          documents: [{ id: "1", language: "en", text }],
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text();
      console.error(`Language API Error (${res.status}):`, errText);
      return [];
    }

    const data = await res.json();
    return (
      data.documents?.[0]?.keyPhrases?.map((s: string) => s.toLowerCase()) || []
    );
  } catch (e) {
    console.error("Extraction Logic Failed:", e);
    return [];
  }
}

/* ---------------- Azure Search ---------------- */
async function searchOpportunities(skills: string[]) {
  const endpoint = process.env.AZURE_SEARCH_ENDPOINT;
  const key = process.env.AZURE_SEARCH_KEY;
  // Fallback to "opportunities" if variable is missing, but log it
  const index = process.env.AZURE_SEARCH_INDEX || "opportunities"; 

  console.log(`Searching Azure Index: '${index}' with skills:`, skills);

  if (!endpoint || !key) {
     throw new Error(`Missing Azure Search Config! Endpoint: ${!!endpoint}, Key: ${!!key}`);
  }

  const query = skills.join(" ");

  const res = await fetch(
    `${endpoint}/indexes/${index}/docs/search?api-version=2023-11-01`,
    {
      method: "POST",
      headers: {
        "api-key": key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        search: query,
        // Using 'skills' based on your screenshot
        searchFields: "skills,description,title", 
        select: "id,title,company,description,location,skills",
        top: 20, 
      }),
    }
  );

  if (!res.ok) {
    const err = await res.text();
    // Throw error with status to help debug
    throw new Error(`Azure Search Failed [${res.status}]: ${err}`);
  }

  const data = await res.json();
  return (data.value || []) as AzureSearchJob[];
}

/* ---------------- Main Handler ---------------- */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, skills: inputSkills } = body;

    // 1. Normalize Input Skills
    let userSkills: string[] = Array.isArray(inputSkills)
      ? inputSkills.map((s) => s.toLowerCase())
      : [];

    // 2. Extract Skills if needed
    if (text && userSkills.length === 0) {
      userSkills = await extractSkills(text);
    }

    if (userSkills.length === 0) {
      return NextResponse.json(
        { error: "No skills found. Please enter text or add skills manually." },
        { status: 400 }
      );
    }

    // 3. Fetch Jobs
    const jobs = await searchOpportunities(userSkills);

    // 4. Calculate Matches
    const results: MatchResult[] = jobs.map((job) => {
      // Map 'skills' from DB
      const jobSkills = job.skills || []; 

      const matchedSkills = jobSkills.filter((s) => 
        userSkills.includes(s.toLowerCase())
      );

      const missingSkills = jobSkills.filter((s) => 
        !userSkills.includes(s.toLowerCase())
      );

      const skillMatchPercentage =
        jobSkills.length === 0
          ? 0
          : Math.round((matchedSkills.length / jobSkills.length) * 100);

      const searchScore = job["@search.score"] || 0;
      const finalScore = (searchScore * 0.6) + (skillMatchPercentage * 0.1);

      return {
        id: job.id,
        title: job.title,
        company: job.company,
        description: job.description,
        location: job.location,
        requiredSkills: jobSkills, 
        matchedSkills,
        missingSkills,
        skillMatchPercentage,
        finalScore
      };
    });

    results.sort((a, b) => b.finalScore - a.finalScore);

    return NextResponse.json({
      extractedSkills: userSkills,
      results: results, 
    });

  } catch (err: unknown) {
    console.error("FULL ERROR DETAILS:", err);
    
    // --- FORCE ERROR MESSAGE TO BE A STRING ---
    let errorMessage = "Unknown server error";
    if (err instanceof Error) {
      errorMessage = err.message; // Extracts "Azure Search Failed..."
    } else if (typeof err === "string") {
      errorMessage = err;
    } else {
      errorMessage = JSON.stringify(err);
    }

    return NextResponse.json(
      { 
        error: "Server Error", 
        details: errorMessage 
      },
      { status: 500 }
    );
  }
}