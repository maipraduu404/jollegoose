import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai, Noto_Serif_Thai } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const sans = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Noto_Serif_Thai({
  subsets: ["thai", "latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://baan-quiz.vercel.app"
  ),
  title: "บ้านที่รอคุณอยู่ | JelloDucks",
  description:
    "เรื่องสั้นแบบเลือกทางเดินเอง 5 ฉาก ที่จะบอกว่าคุณเป็นเจ้าของร้านแบบไหน — โดย JelloDucks",
  openGraph: {
    title: "บ้านที่รอคุณอยู่",
    description:
      "เรื่องสั้นแบบเลือกทางเดินเอง ที่จะบอกว่าคุณเป็นเจ้าของร้านแบบไหน",
    type: "website",
    locale: "th_TH",
  },
};

export const viewport: Viewport = {
  themeColor: "#56a5dd",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
