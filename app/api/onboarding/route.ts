import { NextRequest, NextResponse } from "next/server";
import { BlobServiceClient } from "@azure/storage-blob";
import { Connection, Request as SqlRequest, TYPES } from "tedious";
import { randomUUID } from "crypto";
import { getAuthUser } from "@/lib/auth";

export async function POST(req: NextRequest) {
  let connection: Connection | null = null;

  try {
    const user = await getAuthUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const role = formData.get("role") as string;
    const github = formData.get("github") as string;
    const resume = formData.get("resume") as File | null;

    if (!role || !resume) {
      return NextResponse.json(
        { error: "Role and Resume are required" },
        { status: 400 }
      );
    }

    const blobServiceClient = BlobServiceClient.fromConnectionString(
      process.env.AZURE_STORAGE_CONNECTION_STRING!
    );
    const containerClient = blobServiceClient.getContainerClient("resumes");
    await containerClient.createIfNotExists();

    const blobName = `resume-${user.userId}-${randomUUID()}.pdf`;
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);
    const buffer = Buffer.from(await resume.arrayBuffer());

    await blockBlobClient.uploadData(buffer, {
      blobHTTPHeaders: { blobContentType: "application/pdf" },
    });

    connection = new Connection({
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
    });

    await new Promise<void>((resolve, reject) => {
      connection!.on("connect", (err) => (err ? reject(err) : resolve()));
      connection!.connect();
    });

    await new Promise<void>((resolve, reject) => {
      const request = new SqlRequest(
        `INSERT INTO dbo.Onboarding (UserId, Role, Github, ResumeUrl) 
         VALUES (@uid, @role, @github, @url)`,
        (err) => (err ? reject(err) : resolve())
      );

      request.addParameter("uid", TYPES.UniqueIdentifier, user.userId);
      request.addParameter("role", TYPES.NVarChar, role);
      request.addParameter("github", TYPES.NVarChar, github || null);
      request.addParameter("url", TYPES.NVarChar, blockBlobClient.url);

      connection!.execSql(request);
    });

    return NextResponse.json({
      success: true,
      message: "Profile setup complete",
    });
  } catch (error) {
    console.error("Onboarding Error:", error);
    return NextResponse.json({ error: "Onboarding failed" }, { status: 500 });
  } finally {
    if (connection) connection.close();
  }
}
