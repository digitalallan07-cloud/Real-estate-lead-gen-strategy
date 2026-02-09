import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "UAE Real Estate Lead Generation Media Plan & Strategy | New Way Properties Dubai",
  description: "A data-driven approach to generating high-intent property leads for New Way Properties Dubai. AED 45,000/month across Meta, Google, YouTube, and LinkedIn.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} font-[family-name:var(--font-geist-sans)] antialiased bg-gray-950 text-white`}>
        {children}
      </body>
    </html>
  );
}
