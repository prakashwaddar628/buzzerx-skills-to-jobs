import { NextRequest, NextResponse } from "next/server";
import { Connection, Request as SqlRequest, TYPES } from "tedious";
import bcrypt from "bcryptjs";
import { signToken, setAuthCookie } from "@/lib/auth";

interface UserRow {
  id: string;
  email: string;
  passwordHash: string;
  role: string | null;
}

export async function POST(req: NextRequest) {
  let connection: Connection | null = null;

  try {
    const { email, password } = await req.json();
    if (!email || !password)
      return NextResponse.json(
        { error: "Missing credentials" },
        { status: 400 }
      );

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

    const user = await new Promise<UserRow | null>((resolve, reject) => {
      let result: UserRow | null = null;
      const request = new SqlRequest(
        `SELECT u.Id, u.Email, u.PasswordHash, o.Role 
         FROM dbo.Users u
         LEFT JOIN dbo.Onboarding o ON u.Id = o.UserId
         WHERE u.Email = @email`,
        (err) => {
          if (err) reject(err);
          else resolve(result);
        }
      );
      request.addParameter("email", TYPES.NVarChar, email);
      request.on("row", (columns) => {
        result = {
          id: columns[0].value,
          email: columns[1].value,
          passwordHash: columns[2].value,
          role: columns[3].value,
        };
      });
      connection!.execSql(request);
    });

    if (!user)
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid)
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );

    const token = await signToken({
      userId: user.id,
      email: user.email,
      role: user.role || "",
    });

    await setAuthCookie(token);

    return NextResponse.json({
      success: true,
      user: { userId: user.id, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  } finally {
    if (connection) connection.close();
  }
}
