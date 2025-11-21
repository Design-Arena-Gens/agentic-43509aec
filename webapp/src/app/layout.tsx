import type { Metadata } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-arabic-sans",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "تمييز استغلال النفوذ عن الرشوة والمحسوبية في التشريع الجزائري",
  description:
    "مذكرة مرجعية موجزة تشرح أركان جنحة استغلال النفوذ والمعايير العملية للتمييز بينها وبين الرشوة والمحسوبية وفق قانون مكافحة الفساد والقانون الجنائي الجزائري.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${notoSansArabic.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
