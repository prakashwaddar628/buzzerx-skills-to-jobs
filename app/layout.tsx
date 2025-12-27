import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/landing/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevPath — AI Skills to Jobs Platform",
  description:
    "DevPath is an AI-first skills-to-jobs platform that analyzes student skills, builds personalized roadmaps, and connects them to real internships using Microsoft Azure AI.",
  keywords: [
    "AI career platform",
    "skills to jobs",
    "student internships",
    "Azure OpenAI",
    "Imagine Cup",
    "career roadmap AI",
  ],
  authors: [{ name: "BuzzerX" }],
  openGraph: {
    title: "DevPath — AI Skills to Jobs Platform",
    description:
      "AI-powered career operating system for students from tier-2 and tier-3 cities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-gray-50 text-gray-900 antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
