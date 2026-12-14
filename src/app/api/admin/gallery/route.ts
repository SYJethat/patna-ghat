import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { galleryMediaSchema } from "@/lib/validators";
import { readPortalStore, writePortalStore } from "@/services/portal.service";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const json = await req.json();
  const parsed = galleryMediaSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid media data" }, { status: 400 });
  }

  const store = await readPortalStore();
  const media = {
    id: `gal-${Date.now()}`,
    ...parsed.data,
    uploadedAt: new Date().toISOString().slice(0, 10),
  };
  store.galleryMedia.unshift(media);
  await writePortalStore(store);
  return NextResponse.json({ media }, { status: 201 });
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const store = await readPortalStore();
  store.galleryMedia = store.galleryMedia.filter((g) => g.id !== id);
  await writePortalStore(store);
  return NextResponse.json({ ok: true });
}
