import { NextRequest, NextResponse } from "next/server";
import { Connection, Request as SqlRequest, TYPES } from "tedious";
import { extractTextFromPdf } from "@/lib/resumeParser";
import { GoogleGenerativeAI } from "@google/generative-ai";

interface AnalysisResponse {
  analysisId?: string;
  matchScore: number;
  strengths: string[];
  gaps: string[];
  recommendation: string;
}

export async function POST(req: NextRequest) {
  try {
    const { role, userId } = await req.json();

    if (!role || !userId) {
      return NextResponse.json(
        { error: "Missing role or userId" },
        { status: 400 }
      );
    }

    const resumeUrl = await getResumeUrlFromDb(userId);

    if (!resumeUrl) {
      return NextResponse.json(
        { error: "Resume not found", code: "NO_RESUME" },
        { status: 404 }
      );
    }

    const text = await extractTextFromPdf(resumeUrl);
    if (!text) throw new Error("PDF Extraction failed");

    const aiResult = await analyzeWithGemini(text, role);
    const savedId = await saveAnalysisToDb(userId, role, aiResult);

    return NextResponse.json({
      ...aiResult,
      analysisId: savedId,
    });
  } catch (error: any) {
  console.error("Detailed Error:", error);
  return NextResponse.json(
    { error: error.message || "Unknown Error", details: JSON.stringify(error) }, 
    { status: 500 }
  );
}
}

// --- AI HELPER FUNCTION ---
async function analyzeWithGemini(
  resumeText: string,
  targetRole: string
): Promise<AnalysisResponse> {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    You are an expert technical recruiter. Analyze the resume below for the role of **${targetRole}**.
    
    Resume Text:
    "${resumeText.slice(0, 15000)}"
    
    Return a strict JSON object with this structure:
    {
      "score": number (0-100),
      "strengths": ["list", "of", "matching", "skills"],
      "gaps": ["list", "of", "missing", "critical", "skills"],
      "recommendation": "A 2-sentence summary of advice."
    }
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  const cleanedText = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    const data = JSON.parse(cleanedText);
    return {
      matchScore: data.score || 0,
      strengths: data.strengths || [],
      gaps: data.gaps || [],
      recommendation:
        data.recommendation || "Focus on filling your skill gaps.",
    };
  } catch (e) {
    console.error("AI JSON Parse Error:", text);
    return {
      matchScore: 0,
      strengths: [],
      gaps: [],
      recommendation: "AI Analysis failed to format response.",
    };
  }
}

// --- DB HELPER: GET URL ---
async function getResumeUrlFromDb(userId: string): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const connection = new Connection({
      server: process.env.AZURE_SQL_SERVER!,
      authentication: {
        type: "default",
        options: {
          userName: process.env.AZURE_SQL_USER!,
          password: process.env.AZURE_SQL_PASSWORD!,
        },
      },
      options: {
        database: process.env.AZURE_SQL_DATABASE!,
        encrypt: true,
        trustServerCertificate: true,
      },
    });

    connection.on("connect", (err) => {
      if (err) return reject(err);

      const request = new SqlRequest(
        "SELECT ResumeUrl FROM dbo.Onboarding WHERE UserId = @id",
        (err) => {
          if (err) reject(err);
        }
      );
      request.addParameter("id", TYPES.UniqueIdentifier, userId);

      let url: string | null = null;
      request.on("row", (cols) => {
        url = cols[0].value;
      });
      request.on("requestCompleted", () => {
        connection.close();
        resolve(url);
      });
      connection.execSql(request);
    });
    connection.connect();
  });
}

// --- DB HELPER: SAVE ANALYSIS ---
async function saveAnalysisToDb(
  userId: string,
  role: string,
  data: AnalysisResponse
): Promise<string> {
  return new Promise((resolve) => {
    const connection = new Connection({
      server: process.env.AZURE_SQL_SERVER!,
      authentication: {
        type: "default",
        options: {
          userName: process.env.AZURE_SQL_USER!,
          password: process.env.AZURE_SQL_PASSWORD!,
        },
      },
      options: {
        database: process.env.AZURE_SQL_DATABASE!,
        encrypt: true,
        trustServerCertificate: true,
      },
    });

    connection.on("connect", (err) => {
      if (err) {
        console.error("DB Connect Error:", err);
        resolve("");
        return;
      }

      const request = new SqlRequest(
        `INSERT INTO dbo.AnalysisResults (UserId, Role, MatchScore, Strengths, Gaps, Recommendation) 
         OUTPUT INSERTED.Id 
         VALUES (@uid, @role, @score, @strengths, @gaps, @rec)`,
        (err) => {
          if (err) console.error("DB Insert Error:", err);
        }
      );

      request.addParameter("uid", TYPES.UniqueIdentifier, userId);
      request.addParameter("role", TYPES.NVarChar, role);
      request.addParameter("score", TYPES.Int, data.matchScore);
      request.addParameter(
        "strengths",
        TYPES.NVarChar,
        JSON.stringify(data.strengths)
      );
      request.addParameter("gaps", TYPES.NVarChar, JSON.stringify(data.gaps));
      request.addParameter("rec", TYPES.NVarChar, data.recommendation);

      let newId = "";
      request.on("row", (cols) => {
        newId = cols[0].value.toString();
      });
      request.on("requestCompleted", () => {
        connection.close();
        resolve(newId);
      });
      connection.execSql(request);
    });
    connection.connect();
  });
}
