const testimonials = [
  {
    text: `Sou paciente da Simone há 15 anos. Sempre fui uma pessoa da área de exatas, trabalhei com engenharia e tinha dificuldade em acreditar em algo que não pudesse ver ou comprovar racionalmente.

A Simone foi um verdadeiro divisor de águas na minha vida. Depois que iniciei a terapia quântica com ela, percebi mudanças profundas: as coisas começaram a fluir, oportunidades surgiram e meu processo de despertar foi constante.

Com ela, aprendi que, muitas vezes, fazemos tudo certo, mas, se não estamos em equilíbrio interno, o universo não consegue se conectar conosco para trazer aquilo que desejamos. Esse entendimento transformou minha forma de enxergar a vida.

Ao longo desses anos, passei por diversos tratamentos: terapia quântica, radiestesia, acupuntura, mapa astrológico chinês, e todos trouxeram resultados concretos e positivos.

No início, tive dúvidas sobre o atendimento à distância. Porém, durante a pandemia e após minha imigração para outro país, pude comprovar que a eficácia permanece a mesma, independentemente da distância.

Minha gratidão por essa profissional séria, dedicada e transformadora é imensa. Simone teve um impacto profundo na minha jornada pessoal e espiritual.`,
    author: "Guilherme | Lisboa, Portugal",
  },
  {
    text: `O trabalho da Simone é incrível ! Sou atendida por ela há mais de 12 anos ! E sempre me sinto muito mais leve depois das consultas e de fato ela consegue desatar muitos nós das nossas vidas e abrir muitos caminhos ! E depois de um tempo começamos a fazer on line e é como se fosse presencial! Não muda em nada ! Realmente eu recomendo e sou fã ! Só posso agradecer a Simone por tudo que ela tem feito por mim ao longo destes anos 🙏🥰 !`,
    author: "Tati - Lisboa - Portugal",
  },
  {
    text: `Faço consultas de cura quântica há 20 anos.
Nesse tempo já fui curada de inúmeras doenças físicas, emocionais, espirituais e psicológicas.
Muitas coisas que diversas vezes não percebemos ou não identificamos que atrapalham nossas vidas, nos paralisam e nos trazem doenças.
Tenho inúmeros exemplos concretos para dar, dentre eles, uma gravidez dada como 90% de risco de perder o bebê e através da cura quântica (e de Deus, sempre com a permissão dEle) consegui curar meu menino em 15 dias (a medicina tinha me dado 60 dias no minimo) tudo comprovado com médicos e exames.
Iguais a esse exemplo tive muitos outros.
Simone é fantástica. Desde 2005 faço todas as semanas, com raríssimas exceções.
Sem falar na parte espiritual que nos ajuda no equilíbrio e na libertação.
Deixando claro q nada tem a ver com religião.
Não se trata de Fé, não se trata de cura religiosa.
É física quântica.
Aconselho a todos a se cuidarem.`,
    author: "Flávia C. / RJ",
  },
  {
    text: `Sou imensamente grata pelo trabalho dessa terapeuta tão especial, que foi fundamental para mim durante a pandemia, um período tão desafiador. Suas sessões de alinhamento energético e cura quântica me ajudaram profundamente, mas o diferencial sempre foi sua escuta atenta, profissional e sensitiva. Com muita sensibilidade, ela aponta os pontos que precisam de reflexão, auxiliando na busca de soluções para questões que me afligiam. No pós-pandemia e até os dias de hoje, sigo sendo atendida por ela, que se tornou uma pessoa essencial para meus diversos processos de crescimento pessoal. Um trabalho feito com verdade, cuidado e acolhimento. Gratidão por tanto.`,
    author: "✨Heloisa - RJ",
  },
  {
    text: `Conheci a Simone há cerca de três anos, por indicação de uma amiga. Mesmo morando nos Estados Unidos e nunca tendo nos encontrado pessoalmente, a experiência com a terapia dela sempre foi real, presente e transformadora. As conversas, as orientações e a energia que ela transmite chegam com uma clareza que atravessa qualquer distância.

A Simone realiza um trabalho especial, feito com presença, estudo constante e uma escuta que acolhe. Ela está sempre se atualizando, buscando novos conhecimentos para servir melhor — e isso aparece em cada sessão.

Na nossa família, os resultados foram concretos. Quando meu filho enfrentou dificuldades com um professor, foi a Simone quem trouxe uma compreensão mais profunda: ela identificou um detalhe de uma vida passada que explicava a sensibilidade dele naquela relação. A partir disso, mudamos a forma de orientá‑lo — e em poucos dias tudo se transformou. Ele voltou a ficar leve, feliz para ir à escola, e até o comportamento do professor mudou.

Também vivi mudanças que pareciam impossíveis. Depois de anos travada no inglês e com medo de dirigir, encontrei na Simone suporte emocional, energético e prática ao mesmo tempo. Mesmo à distância, ela me ajudou a desfazer camadas antigas. Em menos de um ano, eu estava falando inglês com naturalidade e, com uma paz interna inédita, decidi tirar minha carteira de motorista. Três meses depois, eu estava dirigindo — livre, independente, vivendo outra vida.

Essas transformações se refletiram em toda a família: promoções, resolução de questões antigas, mais equilíbrio emocional e uma rotina mais leve. Tudo isso sem nunca termos encontrado a Simone pessoalmente — apenas sentindo, repetidas vezes, o impacto real do trabalho dela.

Para nós, a Simone não é apenas uma terapeuta. Ela é uma presença de energia curativa, alguém que guia, esclarece e transforma com amor, conhecimento e dedicação. Ela tem um dom — e o mais bonito é que ela o aceitou com amorosidade, colocando esse presente a serviço do bem. Conhecer a Simone foi um verdadeiro salto quântico nas nossas vidas — um antes e depois que sentimos no cotidiano. O trabalho dela é luminoso e merece ser conhecido por mais pessoas.`,
    author: "Marise - Seattle",
  },
];

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[0] }) {
  return (
    <div className="bg-[#b1b097] border-[0.5px] border-[rgba(249,205,108,0.3)] rounded-[32px] md:rounded-[48px] lg:rounded-[64px] p-5 md:p-6 lg:p-8 flex flex-col gap-5 md:gap-6 break-inside-avoid mb-6 md:mb-8 lg:mb-[27px]">
      {/* Quote text */}
      <p className="font-[family-name:var(--font-didact-gothic)] text-dark-green text-xs md:text-sm lg:text-[14px] leading-[1.5] whitespace-pre-line">
        {testimonial.text}
      </p>

      {/* Author */}
      <p className="font-[family-name:var(--font-domine)] font-bold text-dark-green text-sm md:text-base leading-[1.5]">
        {testimonial.author}
      </p>
    </div>
  );
}

export default function Depoimentos() {
  return (
    <section className="flex flex-col items-center py-12 md:py-16 lg:py-[100px] px-4 md:px-8 lg:px-12 gap-10 md:gap-14 lg:gap-[87px] bg-sage-bg">
      {/* Header */}
      <div className="flex flex-col items-center gap-3 md:gap-4 lg:gap-[17px] text-center max-w-[1136px] w-full">
        <h2 className="font-[family-name:var(--font-domine)] font-bold text-dark-green-2 text-2xl md:text-4xl lg:text-[64px] leading-normal">
          O que os clientes estão dizendo
        </h2>
        <p className="font-[family-name:var(--font-didact-gothic)] text-green-text-70 text-base md:text-2xl lg:text-[36px] leading-normal">
          Veja por si mesmo os testemunhos de pessoas que tiveram uma reconexão
          com a vida de novo
        </p>
      </div>

      {/* Testimonials - Masonry layout using CSS columns */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 md:gap-8 lg:gap-[27px] w-full max-w-[1650px]">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={index} testimonial={testimonial} />
        ))}
      </div>
    </section>
  );
}
