import type { Metadata } from "next";
import { JsonLd } from "@/components/common/JsonLd";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import PracticeAreas from "@/components/sections/PracticeAreas";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import CursorGlow from "@/components/common/CursorGlow";
import LoadingScreen from "@/components/common/LoadingScreen";

export const metadata: Metadata = {
  alternates: { canonical: "https://defensajuridica.mx" },
};

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <PracticeAreas />
        <Services />
        <About />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <JsonLd />
    </>
  );
}
