import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> } // Next.js 15: params is a Promise
) {
  try {
    const { id } = await params;

    const endpoint = process.env.AZURE_SEARCH_ENDPOINT;
    const key = process.env.AZURE_SEARCH_KEY;
    const index = process.env.AZURE_SEARCH_INDEX;

    if (!endpoint || !key || !index) {
      return NextResponse.json(
        { error: "Server configuration missing" },
        { status: 500 }
      );
    }

    // Azure Search Lookup by Key (ID)
    const response = await fetch(
      `${endpoint}/indexes/${index}/docs/${id}?api-version=2023-11-01`,
      {
        method: "GET",
        headers: {
          "api-key": key,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: "Job not found" }, { status: 404 });
      }
      throw new Error(`Azure Search Error: ${response.statusText}`);
    }

    const job = await response.json();

    return NextResponse.json(job);
  } catch (error) {
    console.error("Get Job Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch job details" },
      { status: 500 }
    );
  }
}