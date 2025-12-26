import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

// Load the Inter font (Standard for modern clean UIs)
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DevPath - The Cheat Code for Your Career",
  description: "AI-powered career roadmap and internship matcher for developers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900 antialiased`}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}