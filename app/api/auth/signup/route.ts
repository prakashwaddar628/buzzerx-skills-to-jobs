import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { Connection, Request as SqlRequest, TYPES } from "tedious";
import { signToken, setAuthCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  let connection: Connection | null = null;

  try {
    const { fullName, email, password } = await req.json();

    if (!fullName || !email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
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
      connection!.on("connect", (err) => (err ? reject(err) : resolve()));
      connection!.connect();
    });

    const emailCheck = await new Promise<boolean>((resolve, reject) => {
      let exists = false;
      const req = new SqlRequest(
        "SELECT COUNT(*) FROM dbo.Users WHERE Email = @email",
        (err) => (err ? reject(err) : resolve(exists))
      );
      req.addParameter("email", TYPES.NVarChar, email);
      req.on("row", (cols) => {
        exists = cols[0].value > 0;
      });
      connection!.execSql(req);
    });

    if (emailCheck)
      return NextResponse.json({ error: "Email already exists" }, { status: 409 });

    const newUserId = await new Promise<string>((resolve, reject) => {
      let newId = "";
      const req = new SqlRequest(
        "INSERT INTO dbo.Users (FullName, Email, PasswordHash) OUTPUT INSERTED.Id VALUES (@name, @email, @pass)",
        (err) => (err ? reject(err) : resolve(newId))
      );
      req.addParameter("name", TYPES.NVarChar, fullName);
      req.addParameter("email", TYPES.NVarChar, email);
      req.addParameter("pass", TYPES.NVarChar, hashedPassword);
      req.on("row", (cols) => {
        newId = cols[0].value.toString();
      });
      connection!.execSql(req);
    });

    const token = await signToken({ userId: newUserId, email, role: "" });
    await setAuthCookie(token);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Signup Error:", err);
    return NextResponse.json({ error: "Signup failed" }, { status: 500 });
  } finally {
    if (connection) connection.close();
  }
}