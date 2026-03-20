import Image from "next/image";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="flex flex-col items-center py-16 px-6 md:py-24 lg:py-[130px] gap-10 bg-sage-bg">
      {/* Logo */}
      <div className="flex flex-col items-center">
        <div className="w-[160px] h-[182px] md:w-[200px] md:h-[228px] lg:w-[266px] lg:h-[303px] relative">
          <Image
            src="/images/logo.png"
            alt="Simonne Savassi - Terapia Quântica"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Title Group */}
        <div className="flex flex-col items-center text-center mt-4 gap-5 w-full max-w-[1136px]">
          {/* Terapia QuânTTica */}
          <div className="relative w-full">
            <h1 className="font-[family-name:var(--font-gayathri)] text-dark-green text-5xl md:text-7xl lg:text-[96px] leading-normal">
              Terapia Quân
              <span className="font-[family-name:var(--font-poppins)] tracking-[-7.74px] text-[0.9em]">
                TT
              </span>
              ica
            </h1>
          </div>

          {/* Name */}
          <p className="font-[family-name:var(--font-cinzel)] text-dark-green text-3xl md:text-4xl lg:text-[54px] leading-normal">
            Simonne Savassi
          </p>
        </div>

        {/* Subtitle */}
        <p className="font-[family-name:var(--font-didact-gothic)] text-green-text-70 text-xl md:text-2xl lg:text-[36px] leading-normal text-center max-w-[1136px] mt-8 px-4">
          Onde ciência, consciência e energia se encontram para alinhar energia,
          emoções e mente, promovendo bem-estar e clareza.
        </p>
      </div>

      {/* CTA */}
      <Button href="#contato" variant="large">
        Reserve a sua Primeira sessão
      </Button>
    </section>
  );
}
