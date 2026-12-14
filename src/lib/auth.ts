import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export interface AdminSession {
  userId: string;
  email: string;
  role: string;
  nameHi: string;
  nameEn: string;
}

const COOKIE_NAME = "gp_patna_admin_session";

function getSecretKey(): Uint8Array {
  const secret =
    process.env.JWT_SECRET || "dev-only-gram-panchayat-patna-secret-key-change-in-prod";
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(session: AdminSession): Promise<string> {
  return new SignJWT({ ...session })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(getSecretKey());
}

export async function verifyAdminToken(token: string): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (!payload.userId || !payload.email || !payload.role) return null;
    return {
      userId: String(payload.userId),
      email: String(payload.email),
      role: String(payload.role),
      nameHi: String(payload.nameHi || "प्रशासक"),
      nameEn: String(payload.nameEn || "Administrator"),
    };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

export function getSessionCookieName(): string {
  return COOKIE_NAME;
}
