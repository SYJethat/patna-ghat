import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { getSessionCookieName, signAdminToken } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = (body.email || "").trim().toLowerCase();
    const password = body.password || "";

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    let sessionUser = null;

    // 1. Try PostgreSQL AdminUsers if DATABASE_URL is configured and reachable
    if (process.env.DATABASE_URL) {
      try {
        const dbUser = await prisma.adminUsers.findUnique({
          where: { email },
          include: { role: true },
        });
        if (dbUser && dbUser.isActive && !dbUser.deletedAt) {
          const valid = await bcrypt.compare(password, dbUser.passwordHash);
          if (valid) {
            sessionUser = {
              userId: dbUser.id,
              email: dbUser.email,
              role: dbUser.role.name,
              nameHi: dbUser.nameHi,
              nameEn: dbUser.nameEn,
            };
          }
        }
      } catch {
        // Fall through to configured admin credentials when Postgres is not running locally
      }
    }

    // 2. Configured default admin credentials fallback
    if (!sessionUser) {
      const envEmail = (process.env.ADMIN_DEFAULT_EMAIL || "admin@patnagp.gov.in").toLowerCase();
      const envPassword = process.env.ADMIN_DEFAULT_PASSWORD || "ChangeMe@2026";
      if (email === envEmail && password === envPassword) {
        sessionUser = {
          userId: "admin-default",
          email: envEmail,
          role: "SUPER_ADMIN",
          nameHi: "ग्राम पंचायत प्रशासक",
          nameEn: "Gram Panchayat Administrator",
        };
      }
    }

    if (!sessionUser) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = await signAdminToken(sessionUser);
    const res = NextResponse.json({ user: sessionUser });
    res.cookies.set(getSessionCookieName(), token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
