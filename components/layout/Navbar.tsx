"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "../ui/Button";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Nossa Clinica", href: "/#clinica" },
  { label: "Contato", href: "/contato" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border border-border-navbar rounded-full mx-auto max-w-[1523px] mt-0">
      <nav className="flex items-center justify-between px-6 py-1 lg:px-[232px] lg:justify-center lg:gap-[23px] lg:flex-wrap">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Simonne Savassi - Terapia Quântica"
            width={90}
            height={103}
            className="w-[60px] h-auto lg:w-[90px]"
            priority
          />
        </Link>

        {/* Hamburger Button (mobile) */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden flex flex-col gap-[5px] p-2 cursor-pointer"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-dark-green transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-[7px]" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-dark-green transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-dark-green transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
          />
        </button>

        {/* Navigation Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-1 font-[family-name:var(--font-league-spartan)] text-dark-green text-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="px-4 py-2 leading-normal text-center hover:opacity-70 transition-opacity duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button (Desktop) */}
        <div className="hidden lg:block shrink-0">
          <Button href="/contato">Reserve uma sessão</Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="flex flex-col items-center gap-4 pb-6 pt-2 font-[family-name:var(--font-league-spartan)] text-dark-green text-xl">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="py-2 hover:opacity-70 transition-opacity duration-200"
            >
              {link.label}
            </Link>
          ))}
          <Button href="/contato" className="mt-2 text-xl !text-[20px] !px-6 !py-4 !h-auto">
            Reserve uma sessão
          </Button>
        </div>
      </div>
    </header>
  );
}
