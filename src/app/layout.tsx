import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FrontendPrep — Premium Interview Preparation",
    template: "%s | FrontendPrep",
  },
  description:
    "Master JavaScript, React, Next.js, CSS, System Design and more. 500+ interview questions with animated explanations, code examples, and professional answers.",
  keywords: [
    "frontend interview",
    "javascript interview",
    "react interview",
    "web development",
    "interview preparation",
  ],
  openGraph: {
    type: "website",
    title: "FrontendPrep — Premium Interview Preparation",
    description: "Ace your frontend interview with 500+ curated questions and animated explanations.",
    siteName: "FrontendPrep",
  },
  twitter: {
    card: "summary_large_image",
    title: "FrontendPrep — Premium Interview Preparation",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
