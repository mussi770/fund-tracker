import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "מעקב מדדים | Fund Tracker",
  description: "מעקב מדדים, קרנות מחקות ומניות מבורסת תל אביב ושווקים עולמיים",
  openGraph: {
    title: "מעקב מדדים",
    description: "השוואת מדדים וקרנות בזמן אמת",
    locale: "he_IL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
