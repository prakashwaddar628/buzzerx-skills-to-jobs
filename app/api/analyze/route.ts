import { NextRequest, NextResponse } from "next/server";
import { extractTextFromPdf } from "@/lib/resumeParser";
import { Connection, Request as SqlRequest, TYPES } from "tedious";
import { hybridExtractSkills } from "@/lib/hybridSkillExtractor";

interface AnalysisResponse {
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
        { error: "Resume not found for this user" },
        { status: 404 }
      );
    }

    const text = await extractTextFromPdf(resumeUrl);

    const extractedSkills = await hybridExtractSkills(text);
    const analysisResult: AnalysisResponse = generateMockAnalysis(
      role,
      extractedSkills
    );

    return NextResponse.json(analysisResult);
  } catch (error) {
    console.error("Analysis Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

function generateMockAnalysis(
  role: string,
  userSkills: string[]
): AnalysisResponse {
  const commonRequiredSkills: Record<string, string[]> = {
    "Junior Backend Developer": ["Python", "SQL", "Git", "FastAPI", "Docker"],
    "Frontend Developer": ["React", "TypeScript", "Tailwind", "Next.js"],
    "Data Scientist": ["Python", "Pandas", "Machine Learning", "SQL"],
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
    totalpoints > 0 ? Math.round((strengths.length / totalpoints) * 100) : 50;

  return {
    matchScore,
    strengths: strengths.length > 0 ? strengths : userSkills.slice(0, 3),
    gaps:
      gaps.length > 0 ? gaps : ["Advanced System Design", "Cloud Architecture"],
    recommendation: `To improve your fit for the ${role} position, focus on acquiring the missing skills listed above. Your foundation in ${
      strengths[0] || "coding"
    } is a good start.`,
  };
}

async function getResumeUrlFromDb(userId: string): Promise<string | null> {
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

  return new Promise((resolve, reject) => {
    connection.on("connect", (err) => {
      if (err) {
        connection.close();
        reject(err);
        return;
      }

      const request = new SqlRequest(
        "SELECT ResumeUrl FROM dbo.Users WHERE Id = @id",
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
