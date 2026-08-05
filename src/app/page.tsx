import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import Process from "@/components/Process";
import JournalCarousel from "@/components/JournalCarousel";
import ProposalFooter from "@/components/NewsletterFooter";
import LeadCaptureModal from "@/components/LeadCaptureModal";

export default function Home() {
  return (
    <main className="min-h-screen bg-aura-taupe text-aura-charcoal">
      <Header />
      <Hero />
      <Philosophy />
      <ProjectsCarousel />
      <Process />
      <JournalCarousel />
      <ProposalFooter />

      {/* Exit-Intent & Timed Lead Generation Modal */}
      <LeadCaptureModal />
    </main>
  );
}
