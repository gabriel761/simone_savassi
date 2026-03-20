import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FAQ from "@/components/sections/FAQ";
import Button from "@/components/ui/Button";

export default function ContatoPage() {
  return (
    <div className="flex flex-col w-full bg-sage-bg min-h-screen">
      <Navbar />

      {/* Reserve conosco section */}
      <section className="flex flex-col items-center py-12 md:py-24 lg:py-[146px] px-4 md:px-8 w-full max-w-[1728px] mx-auto">
        {/* Main Image */}
        <div className="relative w-full max-w-[1026px] h-[300px] md:h-[450px] lg:h-[646px] rounded-[48px] md:rounded-[72px] lg:rounded-[96px] overflow-hidden shrink-0">
          <Image
            src="/images/contact-hero.png"
            alt="Decoração do consultório"
            fill
            className="object-cover"
          />
          {/* Blend overlay */}
          <div className="absolute inset-0 bg-[rgba(3,38,30,0.5)] mix-blend-saturation" />
        </div>

        {/* Text and Cards */}
        <div className="flex flex-col items-center gap-16 md:gap-20 lg:gap-[117px] w-full pt-16 md:pt-20 lg:pt-[70px]">
          {/* Titles */}
          <div className="flex flex-col items-center gap-6 md:gap-8 lg:gap-[25px] w-full max-w-[1322px] text-center">
            <h1 className="font-[family-name:var(--font-domine)] font-bold text-dark-green-2 text-4xl md:text-6xl lg:text-[96px] leading-normal">
              Reserve conosco
            </h1>
            <p className="font-[family-name:var(--font-didact-gothic)] text-[rgba(1,71,56,0.7)] text-base md:text-2xl lg:text-[36px] leading-normal max-w-[1136px]">
              Se esta pronto para reservar uma consulta ou tem perguntas para fazer,
              eu adoraria escutar. Entre em contato e marque uma consulta
            </p>
          </div>

          {/* Cards Container */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 lg:gap-8 w-full max-w-[1648px]">
            {/* WhatsApp Card */}
            <div className="bg-[#b1b097] border-[0.5px] border-[rgba(249,205,108,0.3)] rounded-[48px] md:rounded-[72px] lg:rounded-[96px] flex flex-col md:flex-row items-center md:items-start lg:justify-center p-8 md:p-10 lg:pt-[60px] lg:pb-[15px] gap-6 md:gap-10 lg:gap-[60px] w-full lg:w-[800px] lg:h-[248px]">
              <div className="relative w-[60px] h-[60px] md:w-[75px] md:h-[75px] lg:w-[90px] lg:h-[90px] shrink-0">
                <Image
                  src="/images/icons/whatsapp.png"
                  alt="WhatsApp"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col items-center md:items-start gap-4 md:gap-6 lg:gap-[24px]">
                <p className="font-[family-name:var(--font-domine)] font-bold text-[rgba(1,72,56,0.7)] text-xl md:text-2xl lg:text-[32px] leading-none">
                  Whatsapp
                </p>
                <a
                  href="https://wa.me/5521999567627"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-[family-name:var(--font-domine)] text-dark-green text-lg md:text-2xl lg:text-[32px] leading-normal md:leading-[32px] tracking-[-0.4px]"
                >
                  +55 21 99956 - 7627
                </a>
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-[#b1b097] border-[0.5px] border-[rgba(249,205,108,0.3)] rounded-[48px] md:rounded-[72px] lg:rounded-[96px] flex flex-col md:flex-row items-center md:items-start lg:justify-center p-8 md:p-10 lg:pt-[60px] lg:pb-[15px] gap-6 md:gap-8 lg:gap-[28px] w-full lg:w-[800px] lg:h-[248px]">
              <div className="relative w-[60px] h-[60px] md:w-[75px] md:h-[75px] lg:w-[90px] lg:h-[90px] shrink-0">
                <Image
                  src="/images/icons/address.png"
                  alt="Endereço"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col items-center md:items-start gap-4 md:gap-6 lg:gap-[24px] max-w-[510px]">
                <p className="font-[family-name:var(--font-domine)] font-bold text-[rgba(1,72,56,0.7)] text-xl md:text-2xl lg:text-[32px] leading-none">
                  Consultorio
                </p>
                <p className="font-[family-name:var(--font-domine)] text-[#06352a] text-base md:text-xl lg:text-[32px] leading-normal text-center md:text-left">
                  Av. das Américas, 7907 - bloco 1 Sala 210 - Barra da Tijuca - RJ
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Entre no whatsapp - CTA section */}
      <section className="flex flex-col items-center py-12 md:py-20 lg:py-[40px] px-4 md:px-8 gap-8 md:gap-10 lg:gap-[25px] w-full mb-8 lg:mb-16">
        <h2 className="font-[family-name:var(--font-domine)] font-bold text-dark-green-2 text-4xl md:text-6xl lg:text-[96px] leading-normal text-center">
          Entre no whatsapp
        </h2>
        <p className="font-[family-name:var(--font-didact-gothic)] text-[rgba(1,71,56,0.7)] text-base md:text-2xl lg:text-[36px] leading-normal text-center max-w-[1136px]">
          Clique embaixo para marcar a sua consulta direto
        </p>

        {/* We use a custom button here since we need the WhatsApp icon inside */}
        <a
          href="https://wa.me/5521999567627"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-ash-brown text-white-brand font-[family-name:var(--font-league-spartan)] font-semibold rounded-[64px] px-8 py-4 lg:px-[43px] lg:py-[23px] text-lg lg:text-[28px] leading-normal flex items-center justify-center gap-4 lg:gap-[24px] hover:opacity-90 transition-opacity mt-6 shadow-sm"
        >
          <div className="relative w-8 h-8 lg:w-[50px] lg:h-[50px] shrink-0">
            <Image
              src="/images/icons/whatsapp.png"
              alt="WhatsApp"
              fill
              className="object-contain"
            />
          </div>
          <span>Reserve a sua Primeira sessão</span>
        </a>
      </section>

      {/* Google Maps Embed Section - Empty placeholder with spacing as requested */}
      <section className="w-full bg-[#E5EEED] min-h-[400px] md:min-h-[700px] lg:min-h-[1160px] relative">
        {/* Placeholder text for context (can be removed later) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-50">
          <p className="font-[family-name:var(--font-domine)] text-dark-green-2 text-xl md:text-3xl">
            [ Espaço Vazio - Google Maps ]
          </p>
        </div>
        {/*
          <iframe 
            src="https://www.google.com/maps/embed?..." 
            width="100%" 
            height="100%" 
            style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
          />
        */}
      </section>

      <FAQ />
      <Footer />
    </div>
  );
}
