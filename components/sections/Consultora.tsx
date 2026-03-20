import Image from "next/image";
import Button from "../ui/Button";

export default function Consultora() {
  return (
    <section className="relative px-4 py-16 md:px-12 md:py-24 lg:px-[50px] lg:py-0">
      {/* Background layers - stacked rounded rectangles */}
      <div className="relative w-full max-w-[1628px] mx-auto">
        {/* Back green layer (lighter) */}
        <div className="absolute inset-0 bg-[#145244] rounded-[48px] md:rounded-[72px] lg:rounded-[96px]" />
        {/* Front green layer (darker) - offset */}
        <div className="absolute top-2 left-1 right-[-1px] bottom-[-2px] md:top-[28px] md:left-[8px] bg-[#03261e] rounded-[48px] md:rounded-[72px] lg:rounded-[96px]" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-10 px-6 py-12 md:px-16 md:py-20 lg:px-[86px] lg:py-[148px]">
          {/* Main content area */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-[44px] items-center lg:items-end w-full">
            {/* Text content */}
            <div className="flex flex-col gap-6 md:gap-8 lg:gap-[42px] text-[#d6e4d4] w-full lg:max-w-[894px] order-2 lg:order-1">
              <p className="font-[family-name:var(--font-domine)] text-lg md:text-xl lg:text-[24px] leading-normal">
                Quem é a sua consultora?
              </p>

              <h2 className="font-[family-name:var(--font-domine)] font-bold text-3xl md:text-5xl lg:text-[72px] leading-normal">
                Conheça Simonne
              </h2>

              <p className="font-[family-name:var(--font-didact-gothic)] text-base md:text-xl lg:text-[32px] leading-none max-w-[805px]">
                Oi meu nome é Simonne. Uma profissional que dedicou mais de 25
                anos na carreira de terapia Quântica. Ofereço a você um espaço
                confortável, harmônico e seguro somente seu, para se livrar de
                preocupações, traumas e más energias, seja no consultório, seja
                no conforto de sua própria casa, por chamada de video.
              </p>

              <p className="font-[family-name:var(--font-cinzel)] text-base md:text-xl lg:text-[32px] leading-none max-w-[872px]">
                Cada consulta é um convite à renovação, expansão do
                autoconhecimento e reconexão com a vida.
              </p>
            </div>

            {/* Profile image */}
            <div className="relative w-[280px] h-[340px] md:w-[400px] md:h-[480px] lg:w-[517px] lg:h-[624px] rounded-[48px] md:rounded-[72px] lg:rounded-[96px] overflow-hidden shrink-0 order-1 lg:order-2">
              <Image
                src="/images/simonne.png"
                alt="Simonne Savassi - Terapeuta Quântica"
                fill
                className="object-cover"
              />
              {/* Soft light overlay */}
              <div className="absolute inset-0 bg-[rgba(3,38,30,0.29)] mix-blend-soft-light" />
            </div>
          </div>

          {/* CTA Button */}
          <Button href="#contato" variant="large">
            Reserve a sua Primeira sessão
          </Button>
        </div>
      </div>
    </section>
  );
}
