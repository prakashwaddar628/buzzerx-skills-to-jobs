import { NextRequest, NextResponse } from "next/server";
import { extractTextFromPdf } from "@/lib/resumeParser";
import { Connection, Request as SqlRequest, TYPES } from "tedious";
import { hybridExtractSkills } from "@/lib/hybridSkillExtractor";

interface AnalysisResponse {
  analysisId?: string;
  matchScore: number;
  strengths: string[];
  gaps: string[];
  recommendation: string;
}

function getSqlConfig() {
  return {
    server: process.env.AZURE_SQL_SERVER!,
    authentication: {
      type: "default" as const,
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
  };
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
        { error: "Resume not found for this user" },
        { status: 404 }
      );
    }

    const text = await extractTextFromPdf(resumeUrl);
    const extractedSkills = await hybridExtractSkills(text);

    const analysisResult = calculateSkillGaps(role, extractedSkills);

    const savedId = await saveAnalysisToDb(userId, role, analysisResult);

    return NextResponse.json({
      ...analysisResult,
      analysisId: savedId,
    });
  } catch (error) {
    console.error("Analysis Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}


function calculateSkillGaps(
  role: string,
  userSkills: string[]
): AnalysisResponse {
  const commonRequiredSkills: Record<string, string[]> = {
    "Junior Backend Developer": [
      "Python",
      "SQL",
      "Git",
      "FastAPI",
      "Docker",
      "PostgreSQL",
    ],
    "Frontend Developer": [
      "React",
      "TypeScript",
      "Tailwind",
      "Next.js",
      "Redux",
    ],
    "Data Scientist": ["Python", "Pandas", "Machine Learning", "SQL", "Azure"],
  };

  const requiredSkills = commonRequiredSkills[role] || [
    "Python",
    "Communication",
    "Problem Solving",
  ];
  const lowerCaseUserSkills = userSkills.map((s) => s.toLowerCase());

  const strengths = requiredSkills.filter((req) =>
    lowerCaseUserSkills.some((userSkill) =>
      userSkill.includes(req.toLowerCase())
    )
  );

  const gaps = requiredSkills.filter(
    (req) =>
      !lowerCaseUserSkills.some((userSkill) =>
        userSkill.includes(req.toLowerCase())
      )
  );

  const totalpoints = requiredSkills.length;
  const matchScore =
    totalpoints > 0 ? Math.round((strengths.length / totalpoints) * 100) : 0;

  return {
    matchScore,
    strengths,
    gaps,
    recommendation: `Based on your resume, you have a ${matchScore}% match for ${role}. Focus on filling the gaps in ${gaps
      .slice(0, 2)
      .join(" and ")} to increase your hiring potential.`,
  };
}

// --- DB HELPERS ---

async function saveAnalysisToDb(
  userId: string,
  role: string,
  data: AnalysisResponse
): Promise<string> {
  return new Promise((resolve) => {
    const connection = new Connection(getSqlConfig());

    connection.on("connect", (err) => {
      if (err) {
        console.error("DB Connect Error (Save):", err);
        return resolve("unsaved-run");
      }

      const request = new SqlRequest(
        `INSERT INTO AnalysisResults (UserId, Role, MatchScore, Strengths, Gaps, Recommendation) 
         OUTPUT INSERTED.Id 
         VALUES (@uid, @role, @score, @strengths, @gaps, @rec)`,
        (err) => {
          if (err) {
            console.error("DB Insert Error:", err);
            resolve("unsaved-run");
          }
        }
      );

      // Using NVarChar for safety
      request.addParameter("uid", TYPES.NVarChar, userId);
      request.addParameter("role", TYPES.NVarChar, role);
      request.addParameter("score", TYPES.Int, data.matchScore);
      request.addParameter(
        "strengths",
        TYPES.NVarChar,
        JSON.stringify(data.strengths)
      );
      request.addParameter("gaps", TYPES.NVarChar, JSON.stringify(data.gaps));
      request.addParameter("rec", TYPES.NVarChar, data.recommendation || "");

      let newId = "";
      request.on("row", (cols) => {
        newId = cols[0].value;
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

async function getResumeUrlFromDb(userId: string): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const connection = new Connection(getSqlConfig());

    connection.on("connect", (err) => {
      if (err) {
        connection.close();
        return reject(err);
      }

      const request = new SqlRequest(
        "SELECT ResumeUrl FROM dbo.Users WHERE Id = @id",
        (err) => {
          if (err) reject(err);
        }
      );

      request.addParameter("id", TYPES.NVarChar, userId);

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
