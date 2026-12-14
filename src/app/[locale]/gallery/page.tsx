import { getTranslations } from "next-intl/server";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { readPortalStore } from "@/services/portal.service";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const tNav = await getTranslations("nav");
  const store = await readPortalStore();

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold text-[#7F1D1D]">{tNav("gallery")}</h1>
      <GalleryClient categories={store.galleryCategories} media={store.galleryMedia} />
    </main>
  );
}
