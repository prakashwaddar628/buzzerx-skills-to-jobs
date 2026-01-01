import { NextRequest, NextResponse } from "next/server";
import { Connection, Request as SqlRequest, TYPES } from "tedious";
import { randomBytes } from "crypto";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    const resetToken = randomBytes(32).toString("hex");
    const expiry = new Date(Date.now() + 3600000);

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

    await new Promise<void>((resolve, reject) => {
      connection.on("connect", (err) => (err ? reject(err) : resolve()));
      connection.connect();
    });

    const userExists = await new Promise<boolean>((resolve, reject) => {
      let count = 0;
      const request = new SqlRequest(
        `UPDATE dbo.Users 
             SET ResetToken = @token, ResetTokenExpiry = @expiry 
             WHERE Email = @email;
             SELECT @@ROWCOUNT`,
        (err) => (err ? reject(err) : null)
      );
      request.addParameter("token", TYPES.NVarChar, resetToken);
      request.addParameter("expiry", TYPES.DateTime, expiry);
      request.addParameter("email", TYPES.NVarChar, email);
      request.on("row", (cols) => {
        count = cols[0].value;
      });
      request.on("requestCompleted", () => resolve(count > 0));
      connection.execSql(request);
    });

    connection.close();

    if (!userExists) {
      return NextResponse.json({
        success: true,
        message: "If that email exists, we sent a link.",
      });
    }

    const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;
    console.log("\n========================================");
    console.log("MOCK EMAIL SERVICE");
    console.log(`To: ${email}`);
    console.log(`Subject: Password Reset`);
    console.log(`Link: ${resetLink}`);
    console.log("========================================\n");

    return NextResponse.json({
      success: true,
      message: "Reset link sent (check console)",
    });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
