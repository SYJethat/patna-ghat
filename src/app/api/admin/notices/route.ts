import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { noticeSchema } from "@/lib/validators";
import { readPortalStore, writePortalStore } from "@/services/portal.service";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const json = await req.json();
  const parsed = noticeSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid notice data" }, { status: 400 });
  }

  const store = await readPortalStore();
  const notice = {
    id: `not-${Date.now()}`,
    ...parsed.data,
    publishedAt: new Date().toISOString().slice(0, 10),
  };
  store.notices.unshift(notice);
  await writePortalStore(store);
  return NextResponse.json({ notice }, { status: 201 });
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const store = await readPortalStore();
  store.notices = store.notices.filter((n) => n.id !== id);
  await writePortalStore(store);
  return NextResponse.json({ ok: true });
}
