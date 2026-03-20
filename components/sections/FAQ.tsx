"use client";

import { useState } from "react";

const faqs = [
  {
    question:
      "Essa terapia pode me ajudar a entender a origem do que eu sinto hoje?",
    answer:
      "Sim. O trabalho terapêutico ajuda a acessar camadas profundas da sua história emocional, muitas vezes indo além do que é consciente, permitindo compreender a origem de padrões, dores ou bloqueios atuais.",
  },
  {
    question: "Preciso reviver experiências difíceis?",
    answer:
      "Não. O processo é suave e conduzido com cuidado. Você não precisa reviver dores para que a transformação aconteça.",
  },
  {
    question:
      "O que normalmente muda na vida de quem faz essa terapia?",
    answer:
      "As pessoas relatam mais leveza, clareza emocional, sensação de alinhamento interno e uma nova forma de lidar com situações que antes causavam sofrimento.",
  },
  {
    question: "Os efeitos são duradouros?",
    answer:
      "Sim, especialmente quando o trabalho alcança a causa do desequilíbrio. O objetivo não é apenas aliviar, mas promover consciência e integração.",
  },
  {
    question: "Como é uma sessão na prática?",
    answer:
      "A sessão acontece em um ambiente seguro e acolhedor, com técnicas sutis que respeitam seus limites. Você permanece consciente e confortável durante todo o processo.",
  },
  {
    question: "Preciso acreditar para funcionar?",
    answer:
      "Não. Não é necessário acreditar ou entender tudo racionalmente. O trabalho acontece independentemente de crenças, respeitando o seu ritmo.",
  },
];

function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className="bg-[#aead95] rounded-[28px] md:rounded-[36px] lg:rounded-[46px] px-4 py-4 md:px-5 md:py-5 lg:px-[24px] lg:py-[20px] w-full text-left cursor-pointer transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-3">
        {/* Question */}
        <p className="font-[family-name:var(--font-domine)] font-bold text-[#03261e] text-base md:text-lg lg:text-[24px] leading-[1.015] flex-1">
          {question}
        </p>

        {/* Toggle icon */}
        <div className="w-8 h-8 md:w-10 md:h-10 lg:w-[48px] lg:h-[48px] shrink-0 flex items-center justify-center">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
          >
            <path
              d="M12 5V19M5 12H19"
              stroke="#03261e"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Answer - animated */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[400px] opacity-100 mt-4 md:mt-5 lg:mt-[22px]" : "max-h-0 opacity-0"
        }`}
      >
        <p className="font-[family-name:var(--font-didact-gothic)] text-[#03261e] text-sm md:text-lg lg:text-[20px] leading-[1.015]">
          {answer}
        </p>
      </div>
    </button>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="flex flex-col items-center py-12 md:py-14 lg:py-[70px] px-4 md:px-8 gap-12 md:gap-16 lg:gap-[120px] bg-sage-bg">
      {/* Title */}
      <h2 className="font-[family-name:var(--font-domine)] font-bold text-dark-green-2 text-2xl md:text-4xl lg:text-[64px] leading-normal text-center">
        Perguntas frequentes
      </h2>

      {/* FAQ Items */}
      <div className="flex flex-col gap-8 md:gap-12 lg:gap-[100px] w-full max-w-[834px]">
        {faqs.map((faq, index) => (
          <FaqItem
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            onToggle={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
          />
        ))}
      </div>
    </section>
  );
}
