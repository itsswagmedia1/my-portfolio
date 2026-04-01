import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tejas — Creative Developer",
  description:
    "Portfolio of Tejas — Creative Developer bridging design and engineering.",
  openGraph: {
    title: "Tejas — Creative Developer",
    description: "Scroll-driven portfolio experience",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
