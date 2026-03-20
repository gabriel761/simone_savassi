import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Servicos from "@/components/sections/Servicos";
import Consultora from "@/components/sections/Consultora";
import Resultados from "@/components/sections/Resultados";
import NossaClinica from "@/components/sections/NossaClinica";
import Depoimentos from "@/components/sections/Depoimentos";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Navbar />
      <Hero />
      <Intro />
      <Servicos />
      <Consultora />
      <Resultados />
      <NossaClinica />
      <Depoimentos />
      <FAQ />
      <Footer />
    </div>
  );
}

