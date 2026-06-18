import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Authority from "@/components/Authority";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Process from "@/components/Process";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <Authority />
      <Gallery />
      <Testimonials />
      <Process />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
