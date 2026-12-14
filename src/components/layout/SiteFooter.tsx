"use client";

import { useTranslations } from "next-intl";
import { ExternalLink, Landmark, Mail, MapPin, ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/routing";

export function SiteFooter() {
  const tSite = useTranslations("site");
  const tNav = useTranslations("nav");
  const tFooter = useTranslations("footer");

  return (
    <footer className="border-t-4 border-[#F59E0B] bg-[#7F1D1D] text-orange-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <Landmark className="h-6 w-6 text-[#F59E0B]" />
              <h3 className="text-base font-bold text-white">{tSite("title")}</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-orange-100/90">
              {tSite("subtitle")}
            </p>
            <p className="mt-2 font-mono text-[11px] text-[#F59E0B]">{tSite("lgdBadge")}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
              {tNav("services")}
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-orange-100">
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  {tNav("about")}
                </Link>
              </li>
              <li>
                <Link href="/meetings" className="hover:text-white hover:underline">
                  {tNav("meetings")}
                </Link>
              </li>
              <li>
                <Link href="/schemes" className="hover:text-white hover:underline">
                  {tNav("schemes")}
                </Link>
              </li>
              <li>
                <Link href="/citizen-services" className="hover:text-white hover:underline">
                  {tNav("services")}
                </Link>
              </li>
              <li>
                <Link href="/important-links" className="hover:text-white hover:underline">
                  {tNav("links")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider text-[#F59E0B] uppercase">
              {tNav("contact")}
            </h4>
            <div className="mt-3 space-y-2 text-xs text-orange-100">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                <span>{tSite("subtitle")}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                <span>serajbhai25@gmail.com</span>
              </p>
              <a
                href="https://meripanchayat.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#F59E0B] hover:underline"
              >
                MeriPanchayat (GoI) <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-red-900 pt-6 text-[11px] text-orange-200/90">
          <p>{tFooter("copyright")}</p>
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#F59E0B]" />
            {tFooter("disclaimer")}
          </p>
        </div>
      </div>
    </footer>
  );
}
