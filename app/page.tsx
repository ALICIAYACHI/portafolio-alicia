import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="contenido" className="pb-16">
        <Hero />
        <BentoGrid />
      </main>
      <Footer />
    </>
  );
}
