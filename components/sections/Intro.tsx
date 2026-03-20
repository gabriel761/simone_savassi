import Image from "next/image";

export default function Intro() {
  return (
    <section className="relative w-full min-h-[600px] md:min-h-[700px] lg:min-h-[980px] rounded-[48px] md:rounded-[72px] lg:rounded-[96px] overflow-hidden shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] flex items-start px-4 py-16 md:px-12 md:py-24 lg:px-[76px] lg:py-[140px]">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source
          src="http://localhost:3845/_videos/v1/ddd91a8c598a806a724b34d08cc695810cbc0238"
          type="video/mp4"
        />
      </video>

      {/* Content Card */}
      <div className="relative z-10 bg-green-overlay backdrop-blur-sm rounded-[32px] md:rounded-[42px] lg:rounded-[52px] px-6 py-6 md:px-10 md:py-8 lg:px-[63px] lg:py-[24px] flex flex-col items-center gap-8 md:gap-12 lg:gap-[56px] w-full max-w-[874px]">
        {/* Logo */}
        <div className="w-[80px] h-[90px] md:w-[100px] md:h-[115px] lg:w-[126px] lg:h-[144px] relative">
          <Image
            src="/images/logo.png"
            alt="Simonne Savassi - Logo"
            fill
            className="object-contain"
          />
        </div>

        {/* Title */}
        <h2 className="font-[family-name:var(--font-domine)] font-bold text-dark-green-2 text-xl md:text-2xl lg:text-[36px] leading-normal text-center w-full">
          O que é Terapia Quântica?
        </h2>

        {/* Description */}
        <p className="font-[family-name:var(--font-didact-gothic)] text-green-text-70 text-base md:text-xl lg:text-[36px] leading-normal text-center w-full">
          A terapia quântica é uma prática integrativa que entende corpo e mente
          como energia e vibração. Ela busca identificar e harmonizar
          desequilíbrios emocionais, mentais e energéticos, ajudando a liberar
          bloqueios, reduzir tensões e fortalecer o bem-estar
        </p>
      </div>
    </section>
  );
}
