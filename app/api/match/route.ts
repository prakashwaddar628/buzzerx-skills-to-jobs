import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { skills } = body;

    if (!skills) {
      return NextResponse.json(
        { error: "Skills are required" },
        { status: 400 }
      );
    }

    const searchText = skills.join(" ");

    const response = await fetch(
      `${process.env.AZURE_SEARCH_ENDPOINT}/indexes/${process.env.AZURE_SEARCH_INDEX}/docs/search?api-version=2023-11-01`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": process.env.AZURE_SEARCH_KEY!,
        },
        body: JSON.stringify({
          search: searchText,
          top: 5,
        }),
      }
    );

    const data = await response.json();

    return NextResponse.json({
      results: data.value || [],
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    );
  }
}