import Image from "next/image";

const benefits = [
  ["Autoconhecimento", "Mais energia e vitalidade", "Equilíbrio emocional"],
  [
    "Liberação de bloqueios",
    "Harmonia energética",
    "Melhora da qualidade de vida",
  ],
  ["Redução do estresse e da ansiedade"],
];

export default function Resultados() {
  return (
    <section className="flex flex-col items-center py-16 md:py-20 lg:py-[80px] px-4 md:px-8 gap-16 md:gap-24 lg:gap-[144px] bg-sage-bg">
      {/* Header */}
      <div className="flex flex-col items-center gap-8 md:gap-12 lg:gap-[66px] w-full">
        {/* Icon */}
        <div className="relative w-[140px] h-[130px] md:w-[180px] md:h-[168px] lg:w-[219px] lg:h-[204px]">
          <Image
            src="/images/icons/ellipse-flower.svg"
            alt=""
            fill
            className="absolute"
          />
          <div className="absolute top-[8px] left-[16px] right-[16px] bottom-[9px] md:top-[6px] md:left-[12px] md:right-[12px] md:bottom-[7px] lg:top-[8px] lg:left-[16px] lg:right-[16px] lg:bottom-[9px]">
            <Image
              src="/images/icons/succulent.png"
              alt=""
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Title */}
        <h2 className="font-[family-name:var(--font-domine)] font-bold text-dark-green-2 text-2xl md:text-4xl lg:text-[64px] leading-normal text-center w-full">
          Qual é o resultado depois da consulta?
        </h2>
      </div>

      {/* Benefits Tags */}
      <div className="flex flex-col items-center gap-6 md:gap-10 lg:gap-[67px] w-full max-w-[1724px] px-4 md:px-8">
        {/* Row 1 */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 lg:gap-[49px]">
          {benefits[0].map((benefit) => (
            <div
              key={benefit}
              className="bg-[#b1b097] rounded-[44px] md:rounded-[66px] lg:rounded-[88px] px-4 py-3 md:px-5 md:py-4 lg:px-[24px] lg:py-[16px] flex items-center justify-center"
            >
              <p className="font-[family-name:var(--font-domine)] font-bold text-[#06352a] text-base md:text-2xl lg:text-[40px] leading-normal text-center whitespace-nowrap">
                {benefit}
              </p>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-[35px]">
          {benefits[1].map((benefit) => (
            <div
              key={benefit}
              className="bg-[#b1b097] rounded-[44px] md:rounded-[66px] lg:rounded-[88px] px-4 py-3 md:px-5 md:py-4 lg:px-[24px] lg:py-[16px] flex items-center justify-center"
            >
              <p className="font-[family-name:var(--font-domine)] font-bold text-[#06352a] text-base md:text-2xl lg:text-[40px] leading-normal text-center whitespace-nowrap">
                {benefit}
              </p>
            </div>
          ))}
        </div>

        {/* Row 3 - centered single tag */}
        <div className="flex justify-center">
          {benefits[2].map((benefit) => (
            <div
              key={benefit}
              className="bg-[#b1b097] rounded-[44px] md:rounded-[66px] lg:rounded-[88px] px-4 py-3 md:px-5 md:py-4 lg:px-[24px] lg:py-[16px] flex items-center justify-center"
            >
              <p className="font-[family-name:var(--font-domine)] font-bold text-[#06352a] text-base md:text-2xl lg:text-[40px] leading-normal text-center whitespace-nowrap">
                {benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
