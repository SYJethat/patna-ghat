import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { GigwAccessibilityWidget } from "@/components/accessibility/GigwAccessibilityWidget";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { LanguagePreferenceModal } from "@/components/navigation/LanguagePreferenceModal";
import { LeftQuickDock } from "@/components/navigation/LeftQuickDock";
import { MainNavbar } from "@/components/navigation/MainNavbar";
import { routing } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isHi = locale === "hi";
  return {
    title: isHi
      ? "पंचायत भवन (ग्राम सचिवालय), पटना | बड़हलगंज, गोरखपुर (273402)"
      : "Gram Panchayat Patna (Gram Sachivalaya) | Barhalganj, Gorakhpur (273402)",
    description: isHi
      ? "ग्राम पंचायत पटना, विकास खंड बड़हलगंज, जिला गोरखपुर, उत्तर प्रदेश का आधिकारिक डिजिटल ग्राम सूचना केंद्र।"
      : "Official Digital Village Portal of Gram Panchayat Patna, Block Barhalganj, District Gorakhpur, Uttar Pradesh.",
    openGraph: {
      title: isHi ? "ग्राम पंचायत पटना (ग्राम सचिवालय)" : "Gram Panchayat Patna",
      locale: isHi ? "hi_IN" : "en_IN",
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as "hi" | "en")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="flex min-h-screen flex-col bg-[#FFFBF5]">
        <MainNavbar />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <LeftQuickDock />
        <GigwAccessibilityWidget />
        <LanguagePreferenceModal />
      </div>
    </NextIntlClientProvider>
  );
}
