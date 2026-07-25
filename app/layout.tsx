import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ملعب لايف — نتائج ونقل نصي مباشر",
  description: "نتائج لحظية ونقل نصي حي لمباريات الدوريات الأوروبية والعربية",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-body">{children}</body>
    </html>
  );
}
