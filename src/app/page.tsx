import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandIntroduction from "@/components/BrandIntroduction";
import Solutions from "@/components/Solutions";
import FeaturedProjects from "@/components/FeaturedProjects";
import Approach from "@/components/Approach";
import Audience from "@/components/Audience";
import TechnologyPartners from "@/components/TechnologyPartners";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import WhatsAppButton from "@/components/WhatsAppButton";
import ContactProvider from "@/components/ContactProvider";

export default function Home() {
  return (
    <ContactProvider>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-bone focus:px-5 focus:py-3 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <BrandIntroduction />
        <Solutions />
        <FeaturedProjects />
        <Approach />
        <Audience />
        <TechnologyPartners />
        <ContactCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </ContactProvider>
  );
}
