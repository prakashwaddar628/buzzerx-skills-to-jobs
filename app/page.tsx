import Hero from "@/components/landing/Hero";
import SocialProof from "@/components/landing/SocialProof";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import ForStudents from "@/components/landing/ForStudents";
import ForEmployers from "@/components/landing/ForEmployers";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";
import AppNavbar from "@/components/AppNavbar";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F7EFE7]">
      <AppNavbar />
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <ForStudents />
      <ForEmployers />
      <CTA />
      <Footer />
    </main>
  );
}