import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Where AI Actually Works in Cloud Infrastructure — Bluebricks Roundtable",
  description:
    "A virtual roundtable on May 22, 2026 with cloud, platform, and DevOps leaders on where AI actually works in cloud infrastructure today, and what's stopping teams from taking it further. Hosted by Bluebricks.",
  openGraph: {
    title:
      "Where AI Actually Works in Cloud Infrastructure — Bluebricks Roundtable",
    description:
      "A small-group, invitation-only conversation with cloud, platform, and DevOps leaders. May 22, 2026 · 1pm ET.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-zinc-900">
        {children}
      </body>
    </html>
  );
}
