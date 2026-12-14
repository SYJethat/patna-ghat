import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { meetingSchema } from "@/lib/validators";
import { readPortalStore, writePortalStore } from "@/services/portal.service";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const json = await req.json();
  const parsed = meetingSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid meeting data" }, { status: 400 });
  }

  const store = await readPortalStore();
  const meeting = {
    id: `mtg-${Date.now()}`,
    ...parsed.data,
    externalUrl: parsed.data.externalUrl || null,
  };
  store.meetings.unshift(meeting);
  await writePortalStore(store);
  return NextResponse.json({ meeting }, { status: 201 });
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const store = await readPortalStore();
  store.meetings = store.meetings.filter((m) => m.id !== id);
  await writePortalStore(store);
  return NextResponse.json({ ok: true });
}
