import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "Inicio", href: "/" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Nossa Clinica", href: "/#clinica" },
  { label: "Contato", href: "/contato" },
];

export default function Footer() {
  return (
    <footer id="contato" className="flex flex-col items-center gap-8 md:gap-12 lg:gap-[58px] px-6 md:px-16 lg:px-[113px] pb-8 bg-sage-bg">
      {/* Main Footer Content */}
      <div className="w-full max-w-[1728px] rounded-bl-[24px] rounded-br-[24px] px-4 py-6 md:px-8 md:py-10 lg:px-[39px] lg:py-[41px]">
        <div className="flex flex-col md:flex-row items-center md:items-center gap-10 md:gap-16 lg:gap-[247px]">
          {/* Logo */}
          <div className="relative w-[180px] h-[180px] md:w-[260px] md:h-[260px] lg:w-[362px] lg:h-[362px] shrink-0">
            <Image
              src="/images/logo.png"
              alt="Simonne Savassi - Terapia Quântica"
              fill
              className="object-contain"
            />
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col items-center md:items-start gap-6 md:gap-10 lg:gap-[65px]">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-[family-name:var(--font-league-spartan)] text-[#052820] text-xl md:text-2xl lg:text-[32px] leading-[32px] tracking-[-0.2px] hover:opacity-70 transition-opacity duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* WhatsApp Contact */}
          <div className="flex flex-col items-center md:items-start gap-3 md:gap-4 lg:gap-[18px] text-[#052820] tracking-[-0.4px]">
            <p className="font-bold text-xl md:text-2xl lg:text-[32px] leading-[32px]">
              Whatsapp
            </p>
            <a
              href="https://wa.me/5521999567627"
              target="_blank"
              rel="noopener noreferrer"
              className="font-[family-name:var(--font-domine)] text-xl md:text-2xl lg:text-[32px] leading-[32px] hover:opacity-70 transition-opacity duration-200"
            >
              +55 21 99956 - 7627
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <p className="font-light text-[#052820] text-xs md:text-sm lg:text-[16px] leading-[25.6px] tracking-[-0.32px] text-center">
        @Todos os direitos reservados
      </p>
    </footer>
  );
}
