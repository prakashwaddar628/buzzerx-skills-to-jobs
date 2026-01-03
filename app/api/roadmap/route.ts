import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: NextRequest) {
  try {
    const { role, gaps } = await req.json();

    if (!role) {
      return NextResponse.json(
        { error: "Role is required" },
        { status: 400 }
      );
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const focusArea = gaps && gaps.length > 0 
      ? `Focus specifically on mastering these missing skills: ${gaps.join(", ")}.`
      : "Focus on core advanced concepts for this role.";

    const prompt = `
      Act as a Senior Engineering Mentor. Create a 4-week intensive learning roadmap for a **${role}**.
      ${focusArea}

      Return a strict JSON array with this structure:
      [
        {
          "week": 1,
          "theme": "Theme of the week",
          "description": "Brief overview of why this is important",
          "tasks": ["Actionable task 1", "Actionable task 2", "Project idea"],
          "resources": ["Search term or generic resource type"]
        }
      ]
      
      Do not include markdown formatting (like \`\`\`json). Just the raw JSON array.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    
    const roadmap = JSON.parse(cleanedText);

    return NextResponse.json({ roadmap });

  } catch (error) {
    console.error("Roadmap Generation Error:", error);
    return NextResponse.json(
      { error: "Failed to generate roadmap" },
      { status: 500 }
    );
  }
}