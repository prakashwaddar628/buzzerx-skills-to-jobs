import { NextRequest, NextResponse } from "next/server";
import { BlobServiceClient } from "@azure/storage-blob";
import bcrypt from "bcryptjs";
import { Connection, Request as SqlRequest, TYPES } from "tedious"; 

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData(); 

    const fullName = formData.get("fullName") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const role = formData.get("role") as string;
    const github = formData.get("github") as string;
    const resume = formData.get("resume") as File | null;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }
    let resumeUrl: string | null = null;

    if (resume && resume.size > 0) {
      const blobClient = BlobServiceClient.fromConnectionString(
        process.env.AZURE_STORAGE_CONNECTION_STRING!
      );

      const container = blobClient.getContainerClient("resumes");
      await container.createIfNotExists();

      const blobName = `${Date.now()}-${resume.name}`;
      const blockBlobClient = container.getBlockBlobClient(blobName);

      const buffer = Buffer.from(await resume.arrayBuffer());
      await blockBlobClient.uploadData(buffer);

      resumeUrl = blockBlobClient.url;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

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
        database: process.env.AZURE_SQL_DB!,
        encrypt: true,
        trustServerCertificate: true,
      },
    });

    const executeQuery = () => {
        return new Promise<void>((resolve, reject) => {
            connection.on("connect", (err) => {
                if (err) {
                    reject(err);
                    return;
                }
                
                const request = new SqlRequest(
                    `INSERT INTO Users 
                    (FullName, Email, PasswordHash, Role, Github, ResumeUrl)
                    VALUES (@name, @email, @password, @role, @github, @resume)`,
                    (err) => {
                        if (err) reject(err);
                        else resolve();
                    }
                );

                request.addParameter("name", TYPES.NVarChar, fullName);
                request.addParameter("email", TYPES.NVarChar, email);
                request.addParameter("password", TYPES.NVarChar, hashedPassword);
                request.addParameter("role", TYPES.NVarChar, role);
                request.addParameter("github", TYPES.NVarChar, github);
                request.addParameter("resume", TYPES.NVarChar, resumeUrl || null); 

                connection.execSql(request);
            });

            connection.connect();
        });
    };

    await executeQuery();

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error("Signup Error:", err);
    return NextResponse.json(
      { error: "Signup failed" },
      { status: 500 }
    );
  }
}