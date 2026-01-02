import 'react-toastify/dist/ReactToastify.css'; 
import { ToastContainer } from 'react-toastify'; 
import { Plus_Jakarta_Sans } from 'next/font/google';

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "BuzzerX - AI Skills to Jobs",
  description: "Turn your effort into verified skills.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${jakarta.className} bg-[#F7EFE7] text-[#1B3A4B] antialiased selection:bg-[#729BA3] selection:text-white`}
      >
        {children}
        <ToastContainer position='top-right'/>
      </body>
    </html>
  );
}
