import 'react-toastify/dist/ReactToastify.css'; 
import { ToastContainer } from 'react-toastify'; 

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DevPath - AI Skills to Jobs",
  description: "Turn your effort into verified skills.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* FORCE background to Cream #F7EFE7 and text to Navy #1B3A4B */}
      <body
        className={`${inter.className} bg-[#F7EFE7] text-[#1B3A4B] antialiased selection:bg-[#729BA3] selection:text-white`}
      >
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
