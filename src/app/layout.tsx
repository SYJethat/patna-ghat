import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ग्राम पंचायत पटना (ग्राम सचिवालय) | Gram Panchayat Patna, Gorakhpur",
  description:
    "Official Digital Village Portal of Gram Panchayat Patna, Block Barhalganj, District Gorakhpur, Uttar Pradesh (PIN 273402).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
        />
      </head>
      <body
        className="min-h-screen antialiased"
        style={{ fontFamily: '"Noto Sans Devanagari", "Inter", system-ui, sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}
