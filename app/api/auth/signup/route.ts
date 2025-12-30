import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { fullName, email, password, targetRole, githubUrl } =
      await req.json();

    if (!fullName || !email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const db = await getDb();

    // Check if user already exists
    const existing = await db
      .request()
      .input("email", email)
      .query("SELECT id FROM users WHERE email = @email");

    if (existing.recordset.length > 0) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create user
    const userResult = await db
      .request()
      .input("fullName", fullName)
      .input("email", email)
      .input("passwordHash", passwordHash)
      .query(`
        INSERT INTO users (full_name, email, password_hash)
        OUTPUT INSERTED.id
        VALUES (@fullName, @email, @passwordHash)
      `);

    const userId = userResult.recordset[0].id;

    // Create student profile
    await db
      .request()
      .input("userId", userId)
      .input("targetRole", targetRole || null)
      .input("githubUrl", githubUrl || null)
      .query(`
        INSERT INTO student_profiles (user_id, target_role, github_url)
        VALUES (@userId, @targetRole, @githubUrl)
      `);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Signup failed" },
      { status: 500 }
    );
  }
}
