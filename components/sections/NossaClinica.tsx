import Image from "next/image";
import Button from "../ui/Button";

export default function NossaClinica() {
  return (
    <section
      id="clinica"
      className="bg-[#03261e] flex flex-col items-center gap-16 md:gap-24 lg:gap-[160px] px-4 py-16 md:px-8 md:py-20 lg:px-[36px] lg:py-[90px]"
    >
      {/* Content */}
      <div className="flex flex-col gap-12 md:gap-20 lg:gap-[127px] w-full max-w-[1656px]">
        {/* Top Row: Text Card + Image */}
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 md:gap-8 lg:gap-[48px] w-full">
          {/* Text Card */}
          <div className="bg-[#014738] rounded-[36px] md:rounded-[52px] lg:rounded-[72px] flex flex-col items-start px-6 py-8 md:px-8 md:py-12 lg:px-[47px] lg:py-[65px] w-full lg:w-[804px] shrink-0">
            <div className="flex items-end gap-4 w-full">
              <div className="flex flex-col gap-12 md:gap-16 lg:gap-[109px] text-[#d6e4d4] w-full lg:max-w-[585px]">
                {/* Title & Description */}
                <div className="flex flex-col gap-6 md:gap-10 lg:gap-[63px]">
                  <h2 className="font-[family-name:var(--font-domine)] font-bold text-2xl md:text-3xl lg:text-[48px] leading-normal">
                    Onde esta o consultório?
                  </h2>
                  <p className="font-[family-name:var(--font-didact-gothic)] text-sm md:text-xl lg:text-[32px] leading-none">
                    Atendemos no conforto do consultório e remotamente no
                    conforto de sua casa. As técnicas e ferramentas usadas
                    funcionam pessoalmente e remotamente.
                  </p>
                </div>

                {/* Address */}
                <div className="font-[family-name:var(--font-domine)] text-sm md:text-xl lg:text-[32px] leading-normal max-w-[500px]">
                  <p>Av. das Américas, 7907 - bloco 1</p>
                  <p>Sala 210 - Barra da Tijuca - RJ</p>
                </div>
              </div>

              {/* Address Icon */}
              <div className="relative w-[50px] h-[50px] md:w-[75px] md:h-[75px] lg:w-[105px] lg:h-[105px] shrink-0 hidden md:block">
                <Image
                  src="/images/icons/address.png"
                  alt="Localização"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Top Right Image */}
          <div className="relative w-full lg:w-[804px] h-[300px] md:h-[400px] lg:h-[568px] rounded-[36px] md:rounded-[52px] lg:rounded-[72px] overflow-hidden shrink-0">
            <Image
              src="/images/consultorio-1.png"
              alt="Consultório Simonne Savassi"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[rgba(1,71,56,0.6)] mix-blend-color rounded-[36px] md:rounded-[52px] lg:rounded-[72px]" />
          </div>
        </div>

        {/* Bottom Row: 2 Images */}
        <div className="flex flex-col md:flex-row items-stretch justify-between gap-6 md:gap-8 lg:gap-[84px] w-full">
          {/* Bottom Left Image - larger */}
          <div className="relative w-full md:w-[58%] h-[280px] md:h-[380px] lg:h-[573px] rounded-[36px] md:rounded-[52px] lg:rounded-[72px] overflow-hidden">
            <Image
              src="/images/consultorio-2.png"
              alt="Open Mall - Localização do consultório"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[rgba(1,71,56,0.6)] mix-blend-color rounded-[36px] md:rounded-[52px] lg:rounded-[72px]" />
          </div>

          {/* Bottom Right Image - smaller */}
          <div className="relative w-full md:w-[40%] h-[280px] md:h-[380px] lg:h-[573px] rounded-[36px] md:rounded-[52px] lg:rounded-[72px] overflow-hidden">
            <Image
              src="/images/consultorio-3.png"
              alt="Interior do consultório"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[rgba(1,71,56,0.6)] mix-blend-color rounded-[36px] md:rounded-[52px] lg:rounded-[72px]" />
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <Button href="#contato" variant="large">
        Reserve a sua Primeira sessão
      </Button>
    </section>
  );
}
