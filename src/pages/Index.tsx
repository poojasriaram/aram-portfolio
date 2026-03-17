import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceGrid from "@/components/ServiceGrid";
import ProjectShowcase from "@/components/ProjectShowcase";
import IndustryMatrix from "@/components/IndustryMatrix";
import HowWeWork from "@/components/HowWeWork";
import TechStack from "@/components/TechStack";
import PdfDownload from "@/components/PdfDownload";
import FAQ from "@/components/FAQ";
import StartProject from "@/components/StartProject";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-16">
      <Hero />
      <ServiceGrid />
      <HowWeWork />
      <TechStack />
      <ProjectShowcase />
      <IndustryMatrix />
      <PdfDownload />
      <FAQ />
      <StartProject />
      <Footer />
    </div>
  </div>
);

export default Index;
