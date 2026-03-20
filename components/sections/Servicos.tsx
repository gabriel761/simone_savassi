import Image from "next/image";

interface ServiceItem {
  icon: string | { main: string; secondary: string };
  title: string;
  description: string;
}

const services: ServiceItem[] = [
  {
    icon: "/images/icons/needle.png",
    title: "Acupuntura",
    description:
      "Estimula pontos específicos do corpo com agulhas para equilibrar a energia vital e promover saúde.",
  },
  {
    icon: { main: "/images/icons/brains.png", secondary: "/images/icons/sparkles.png" },
    title: "Barras de access",
    description:
      "Toque suave em pontos da cabeça para liberar padrões mentais, crenças e bloqueios emocionais.",
  },
  {
    icon: "/images/icons/react.png",
    title: "Cura Quântica",
    description:
      "Atua no campo energético e na consciência para promover equilíbrio físico, emocional e espiritual.",
  },
  {
    icon: { main: "/images/icons/house.png", secondary: "/images/icons/yin-yang.png" },
    title: "Feng Shui",
    description:
      "Harmoniza ambientes organizando espaços para melhorar o fluxo de energia e bem-estar.",
  },
  {
    icon: { main: "/images/icons/scales.png", secondary: "/images/icons/magnet.png" },
    title: "Biomagnetismo",
    description:
      "Uso de ímãs para equilibrar o pH do corpo e auxiliar no reequilíbrio energético.",
  },
  {
    icon: "/images/icons/pendulum.png",
    title: "Radiestesia",
    description:
      "Detecta desequilíbrios energéticos usando instrumentos como pêndulos.",
  },
  {
    icon: { main: "/images/icons/sine.png", secondary: "/images/icons/flash.png" },
    title: "Radiônica",
    description:
      "Emite frequências energéticas para harmonizar campos físicos, emocionais e vibracionais usando gráficos.",
  },
  {
    icon: { main: "/images/icons/sine.png", secondary: "/images/icons/flash.png" },
    title: "Bioressonância",
    description:
      "Serve para encontrar os desequilíbrio do organismo e através das frequencias harmonizar o corpo físico, emocional e mental",
  },
  {
    icon: { main: "/images/icons/muscle.png", secondary: "/images/icons/scales.png" },
    title: "Balanceamento muscular",
    description:
      "Avalia respostas do corpo por meio da força muscular para identificar desequilíbrios energéticos.",
  },
  {
    icon: { main: "/images/icons/guru.png", secondary: "/images/icons/wave-lines.png" },
    title: "Thetahealing",
    description:
      "Técnica meditativa que acessa o estado theta para liberar crenças limitantes e promover cura interna.",
  },
  {
    icon: "/images/icons/crystal.png",
    title: "Terapia de cristais",
    description:
      "Utiliza pedras naturais para equilibrar os chacras, promovendo harmonia emocional, mental e espiritual. Cada cristal atua por meio de sua vibração, auxiliando na liberação de bloqueios e no fortalecimento do bem-estar.",
  },
];

function ServiceIcon({ icon }: { icon: string | { main: string; secondary: string } }) {
  if (typeof icon === "string") {
    return (
      <div className="relative w-[90px] h-[90px] mx-auto">
        <Image src={icon} alt="" fill className="object-contain" />
      </div>
    );
  }

  return (
    <div className="relative w-[130px] h-[130px] mx-auto">
      <div className="absolute bottom-0 left-0 w-[100px] h-[100px]">
        <Image src={icon.main} alt="" fill className="object-contain" />
      </div>
      <div className="absolute top-0 right-0 w-[46px] h-[46px]">
        <Image src={icon.secondary} alt="" fill className="object-contain" />
      </div>
    </div>
  );
}

function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <div className="bg-[#b1b097] border-[0.5px] border-[rgba(249,205,108,0.3)] rounded-[48px] md:rounded-[72px] lg:rounded-[96px] flex flex-col items-center gap-6 px-6 py-8 md:px-8 md:py-10 lg:px-11 lg:pt-[60px] lg:pb-[15px] transition-transform duration-300 hover:scale-[1.02]">
      {/* Icon */}
      <ServiceIcon icon={service.icon} />

      {/* Title */}
      <h3 className="font-[family-name:var(--font-domine)] font-bold text-[rgba(1,72,56,0.7)] text-xl md:text-2xl lg:text-[32px] leading-none text-center">
        {service.title}
      </h3>

      {/* Description */}
      <p className="font-[family-name:var(--font-didact-gothic)] text-[rgba(1,72,56,0.7)] text-sm md:text-base lg:text-[20px] leading-none text-center max-w-[352px]">
        {service.description}
      </p>
    </div>
  );
}

export default function Servicos() {
  return (
    <section
      id="servicos"
      className="flex flex-col items-center py-16 md:py-20 lg:py-[115px] px-4 md:px-8 lg:px-12 gap-16 md:gap-24 lg:gap-[180px] bg-sage-bg"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center gap-4 text-center max-w-[1322px] w-full">
        <p className="font-[family-name:var(--font-domine)] font-bold text-dark-green-2 text-2xl md:text-3xl lg:text-[40px] leading-normal">
          Sobre a Prática
        </p>
        <h2 className="font-[family-name:var(--font-domine)] font-bold text-dark-green-2 text-3xl md:text-4xl lg:text-[64px] leading-normal">
          Quais são os nossos serviços?
        </h2>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-[94px] w-full max-w-[1650px]">
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} />
        ))}
      </div>
    </section>
  );
}
