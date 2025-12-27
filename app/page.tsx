import Navbar from "@/components/Navbar";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import ForStudents from "@/components/landing/ForStudents";
import ForEmployers from "@/components/landing/ForEmployers";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <HowItWorks />
      <ForStudents />
      <ForEmployers />
      <CTA />
      <Footer />
    </main>
  );
}