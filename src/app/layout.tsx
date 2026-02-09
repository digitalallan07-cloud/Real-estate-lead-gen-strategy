import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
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
      <body className={`${poppins.variable} font-[family-name:var(--font-poppins)] antialiased bg-gray-950 text-white`}>
        {children}
      </body>
    </html>
  );
}
