import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { Connection, Request as SqlRequest, TYPES } from "tedious";

type UserRow = {
  id: string;
  passwordHash: string;
};

export async function POST(req: NextRequest) {
  let connection: Connection | null = null;

  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Missing credentials" },
        { status: 400 }
      );
    }

    connection = new Connection({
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

    await new Promise<void>((resolve, reject) => {
      connection!.on("connect", (err) => (err ? reject(err) : resolve()));
      connection!.connect();
    });

    const user = await new Promise<UserRow | null>((resolve, reject) => {
      let result: UserRow | null = null;

      const request = new SqlRequest(
        "SELECT Id, PasswordHash FROM dbo.Users WHERE Email = @email",
        (err) => {
          if (err) reject(err);
          else resolve(result);
        }
      );

      request.addParameter("email", TYPES.NVarChar, email);

      request.on("row", (columns) => {
        result = {
          id: columns[0].value,
          passwordHash: columns[1].value,
        };
      });

      connection!.execSql(request);
    });

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // --- JWT Generation ---
    const token = jwt.sign(
      {
        userId: user.id,
        email,
      },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    );

    // --- Set Cookie ---
    const cookieStore = await cookies();
    cookieStore.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    // --- Return Response ---
    return NextResponse.json({
      success: true,
      user: {
        userId: user.id,
        email: email
      }
    });

  } catch (err: unknown) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  } finally {
    if (connection) connection.close();
  }
}