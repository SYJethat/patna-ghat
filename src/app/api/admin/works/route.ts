import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { developmentProjectSchema } from "@/lib/validators";
import { readPortalStore, writePortalStore } from "@/services/portal.service";

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const json = await req.json();
  const parsed = developmentProjectSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid project data" }, { status: 400 });
  }

  const store = await readPortalStore();
  const project = {
    id: `prj-${Date.now()}`,
    ...parsed.data,
    sourceLabel: "Admin Portal",
    createdAt: new Date().toISOString().slice(0, 10),
  };
  store.projects.unshift(project);
  await writePortalStore(store);
  return NextResponse.json({ project }, { status: 201 });
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const store = await readPortalStore();
  store.projects = store.projects.filter((p) => p.id !== id);
  await writePortalStore(store);
  return NextResponse.json({ ok: true });
}
