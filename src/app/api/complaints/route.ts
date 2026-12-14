import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { complaintCreateSchema, complaintUpdateSchema } from "@/lib/validators";
import { readPortalStore, writePortalStore } from "@/services/portal.service";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const trackingCode = searchParams.get("trackingCode")?.trim().toUpperCase();
  const store = await readPortalStore();

  // Public tracking lookup: returns only sanitized status fields
  if (trackingCode) {
    const match = store.complaints.find((c) => c.trackingCode === trackingCode);
    if (!match) {
      return NextResponse.json({ error: "Tracking ID not found" }, { status: 404 });
    }
    return NextResponse.json({
      trackingCode: match.trackingCode,
      type: match.type,
      category: match.category,
      status: match.status,
      remarksHi: match.remarksHi || "प्रक्रियाधीन",
      remarksEn: match.remarksEn || "Under processing",
      createdAt: match.createdAt,
    });
  }

  // Full list requires admin authentication
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ complaints: store.complaints });
}

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = complaintCreateSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const store = await readPortalStore();
    const trackingCode = `PAT-${Math.floor(10000 + Math.random() * 90000)}`;
    const newComplaint = {
      id: `cmp-${Date.now()}`,
      trackingCode,
      ...parsed.data,
      status: "SUBMITTED" as const,
      remarksHi: "शिकायत सफलतापूर्वक प्राप्त हुई।",
      remarksEn: "Submission received successfully.",
      createdAt: new Date().toISOString(),
    };

    store.complaints.unshift(newComplaint);
    await writePortalStore(store);

    return NextResponse.json(
      { trackingCode, status: newComplaint.status },
      { status: 201 },
    );
  } catch {
    return NextResponse.json({ error: "Failed to submit" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing complaint id" }, { status: 400 });
    }

    const json = await req.json();
    const parsed = complaintUpdateSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
    }

    const store = await readPortalStore();
    const idx = store.complaints.findIndex((c) => c.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Complaint not found" }, { status: 404 });
    }

    store.complaints[idx] = {
      ...store.complaints[idx],
      status: parsed.data.status,
      remarksHi: parsed.data.remarksHi,
      remarksEn: parsed.data.remarksEn,
    };
    await writePortalStore(store);
    return NextResponse.json({ complaint: store.complaints[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update complaint" }, { status: 500 });
  }
}
