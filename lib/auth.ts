import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function getAuthUser() {
  const ck = await cookies();
  const token = ck.get("auth_token")?.value;
  if (!token) return null;

  try {
    return jwt.verify(token, process.env.JWT_SECRET!);
  } catch {
    return null;
  }
}
