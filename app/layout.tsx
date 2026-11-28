import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manyam Originals | Wild Honey, Hill Cashews, Spices & Millets",
  description:
    "Direct tribal harvest from the Manyam hills & Eastern Ghats. Pure raw wild forest honey, W240 hill cashews, high-curcumin turmeric, black pepper, and unpolished millets.",
  openGraph: {
    title: "Manyam Originals | Direct Tribal Harvest",
    description:
      "100% pure wild honey, hill cashews, forest spices, and unpolished millets sourced ethically from indigenous communities.",
    url: "https://vercel.app",
    siteName: "Manyam Originals",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
