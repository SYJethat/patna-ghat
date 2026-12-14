import { Link } from "@/i18n/routing";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-mono text-4xl font-bold text-[#7F1D1D]">404</p>
      <h1 className="mt-2 text-2xl font-bold text-stone-900">
        पृष्ठ उपलब्ध नहीं है · Page Not Found
      </h1>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-[#C2410C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#7F1D1D]"
      >
        मुख्य पृष्ठ पर जाएं · Go Home
      </Link>
    </div>
  );
}
