import { NextRequest, NextResponse } from "next/server";
import { BlobServiceClient } from "@azure/storage-blob";
import bcrypt from "bcryptjs";
import { Connection, Request as SqlRequest, TYPES } from "tedious";
import { randomUUID } from "crypto";
import { signToken, setAuthCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  let connection: Connection | null = null;

  try {
    const formData = await req.formData();

    const fullName = formData.get("fullName") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const role = formData.get("role") as string;
    const github = formData.get("github") as string;
    const resume = formData.get("resume") as File | null;

    if (!fullName || !email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    /* ---------------- Resume validation ---------------- */
    if (resume) {
      if (resume.type !== "application/pdf") {
        return NextResponse.json(
          { error: "Resume must be a PDF" },
          { status: 400 }
        );
      }
      if (resume.size > 10 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Resume must be under 10MB" },
          { status: 400 }
        );
      }
    }

    /* ---------------- Upload Resume to Blob ---------------- */
    let resumeUrl: string | null = null;

    if (resume) {
      const blobServiceClient = BlobServiceClient.fromConnectionString(
        process.env.AZURE_STORAGE_CONNECTION_STRING!
      );

      const containerClient = blobServiceClient.getContainerClient("resumes");
      await containerClient.createIfNotExists();

      const blobName = `resume-${randomUUID()}.pdf`;
      const blockBlobClient = containerClient.getBlockBlobClient(blobName);

      const buffer = Buffer.from(await resume.arrayBuffer());

      await blockBlobClient.uploadData(buffer, {
        blobHTTPHeaders: { blobContentType: "application/pdf" },
      });

      resumeUrl = blockBlobClient.url;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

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
      connection!.on("connect", (err) => {
        if (err) reject(err);
        else resolve();
      });
      connection!.connect();
    });

    const emailCheck = await new Promise<boolean>((resolve, reject) => {
      let exists = false;
      const checkReq = new SqlRequest(
        "SELECT COUNT(*) AS count FROM dbo.Users WHERE Email = @email",
        (err) => {
          if (err) reject(err);
          else resolve(exists);
        }
      );
      checkReq.addParameter("email", TYPES.NVarChar, email);
      checkReq.on("row", (columns) => { exists = columns[0].value > 0; });
      connection!.execSql(checkReq);
    });

    if (emailCheck) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    const newUserId = await new Promise<string>((resolve, reject) => {
      let insertedId = "";
      
      const insertReq = new SqlRequest(
        `INSERT INTO dbo.Users (FullName, Email, PasswordHash, Role, Github, ResumeUrl)
         OUTPUT INSERTED.Id
         VALUES (@name, @email, @password, @role, @github, @resume)`,
        (err) => {
          if (err) reject(err);
          else resolve(insertedId);
        }
      );

      insertReq.addParameter("name", TYPES.NVarChar, fullName);
      insertReq.addParameter("email", TYPES.NVarChar, email);
      insertReq.addParameter("password", TYPES.NVarChar, hashedPassword);
      insertReq.addParameter("role", TYPES.NVarChar, role);
      insertReq.addParameter("github", TYPES.NVarChar, github);
      insertReq.addParameter("resume", TYPES.NVarChar, resumeUrl);

      insertReq.on("row", (columns) => {
        insertedId = columns[0].value.toString();
      });

      connection!.execSql(insertReq);
    });

    const token = await signToken({
      userId: newUserId,
      email: email,
      role: role
    });

    await setAuthCookie(token);

    return NextResponse.json({
      success: true,
      message: "Account created successfully",
      user: { id: newUserId, email, role }
    });

  } catch (err) {
    console.error("Signup Error:", err);
    return NextResponse.json({ error: "Signup failed" }, { status: 500 });
  } finally {
    if (connection) {
      connection.close();
    }
  }
}