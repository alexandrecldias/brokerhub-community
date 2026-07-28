"use client";

import { useState } from "react";

const featuredProjects = [
  {
    name: "Residencial Lancelot",
    location: "Zona Norte, Londrina",
    tag: "Minha Casa Minha Vida",
    highlights: [
      "Piscina Adulto e Infantil",
      "Churrasqueira",
      "Pet Place",
      "Playground",
    ],
  },
  {
    name: "Residencial Linz",
    location: "Sabará III, Londrina",
    tag: "Lançamento",
    highlights: [
      "Sacada com churrasqueira",
      "2 elevadores por torre",
      "Espaço gourmet",
      "Salão de festas",
    ],
  },
  {
    name: "Residencial La Roche",
    location: "Zona Leste, Londrina",
    tag: "Pronto para morar",
    highlights: [
      "Piscina e Espaço Gourmet",
      "Segurança 24h",
      "Bicicletário",
      "Áreas de convivência",
    ],
  },
];

const faqItems = [
  {
    question: "Como funciona o programa Minha Casa Minha Vida?",
    answer:
      "O programa federal oferece subsídios de até R$ 47.500 para famílias com renda de até R$ 4.500, taxa de juros reduzida e uso do FGTS como entrada.",
  },
  {
    question: "Quais regiões têm mais valorização em Londrina?",
    answer:
      "A Zona Norte e a Zona Leste são os principais polos de crescimento e valorização, com empreendimentos estratégicos e completo mix de lazer.",
  },
  {
    question: "Como posso simular o financiamento?",
    answer:
      "Fazemos a simulação gratuita com assessoria completa, cuidando da documentação e do acompanhamento junto ao banco.",
  },
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-orange-500 text-xl font-bold text-white shadow-lg shadow-orange-500/20">
              M
            </div>
            <div>
              <p className="text-lg font-semibold text-white">Milla</p>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Corretora de Imóveis</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#empreendimentos" className="text-sm font-medium text-slate-200 transition hover:text-white">
              Empreendimentos
            </a>
            <a href="#financiamento" className="text-sm font-medium text-slate-200 transition hover:text-white">
              Financiamento
            </a>
            <a href="#contato" className="text-sm font-medium text-slate-200 transition hover:text-white">
              Contato
            </a>
          </nav>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-orange-400 hover:text-white md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Abrir menu"
          >
            <span className="space-y-1">
              <span className="block h-0.5 w-6 bg-current" />
              <span className="block h-0.5 w-6 bg-current" />
              <span className="block h-0.5 w-6 bg-current" />
            </span>
          </button>
        </div>

        {isMenuOpen ? (
          <div className="border-t border-white/10 bg-slate-950/95 px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              <a href="#empreendimentos" className="block rounded-2xl px-4 py-3 text-sm font-medium text-white transition hover:bg-white/5">
                Empreendimentos
              </a>
              <a href="#financiamento" className="block rounded-2xl px-4 py-3 text-sm font-medium text-white transition hover:bg-white/5">
                Financiamento
              </a>
              <a href="#contato" className="block rounded-2xl px-4 py-3 text-sm font-medium text-white transition hover:bg-white/5">
                Contato
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <section
          id="home"
          className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.15),_transparent_32%),linear-gradient(180deg,_rgba(15,23,42,0.95),_rgba(15,23,42,0.72))]"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(15,23,42,0.8), rgba(15,23,42,0.85)), url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1700&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="mx-auto flex min-h-[calc(100vh-76px)] max-w-7xl flex-col justify-center px-6 py-20 sm:py-24">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/15 px-4 py-2 text-sm font-semibold text-orange-200 backdrop-blur-sm">
                <span className="text-orange-300">★</span> Mais de 200 clientes satisfeitos
              </span>
              <h1 className="mt-8 text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
                Viva seu novo imóvel em <span className="text-orange-300">Londrina</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                Lançamentos, pré-lançamentos e obras em construção com condições especiais. Atendimento personalizado e acompanhamento completo.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contato"
                  className="inline-flex items-center justify-center rounded-full bg-orange-500 px-7 py-4 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/20 transition hover:bg-orange-400"
                >
                  Receber ofertas exclusivas
                </a>
                <a
                  href="#empreendimentos"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition hover:border-orange-300 hover:bg-white/10"
                >
                  Ver empreendimentos
                </a>
              </div>
            </div>

            <div className="mt-16 grid gap-4 sm:grid-cols-3">
              {featuredProjects.map((project) => (
                <div key={project.name} className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/40 backdrop-blur-sm">
                  <p className="text-sm uppercase tracking-[0.24em] text-orange-300">{project.tag}</p>
                  <h2 className="mt-4 text-2xl font-semibold text-white">{project.name}</h2>
                  <p className="mt-2 text-sm text-slate-300">{project.location}</p>
                  <ul className="mt-5 space-y-3 text-sm text-slate-300">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-orange-300" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="empreendimentos" className="bg-slate-950 px-6 py-20 text-slate-50 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.24em] text-orange-300">Empreendimentos</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight">Projetos com localização estratégica e lazer completo</h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                Trabalhamos com lançamentos, empreendimentos prontos e projetos Minha Casa Minha Vida para clientes de Londrina e região.
              </p>
            </div>

            <div className="mt-12 grid gap-6 xl:grid-cols-3 lg:grid-cols-2">
              {featuredProjects.map((project) => (
                <article
                  key={project.name}
                  className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-[0_30px_60px_-30px_rgba(15,23,42,0.9)] transition hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-4 rounded-3xl bg-slate-800/70 px-5 py-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-orange-300">{project.tag}</p>
                      <h3 className="mt-3 text-2xl font-semibold text-white">{project.name}</h3>
                    </div>
                    <span className="rounded-3xl bg-orange-500/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-orange-200">
                      {project.location}
                    </span>
                  </div>
                  <ul className="mt-6 space-y-3 text-sm text-slate-300">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-orange-300" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contato"
                    className="mt-8 inline-flex items-center rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-400"
                  >
                    Quero saber mais
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="financiamento" className="bg-white px-6 py-20 text-slate-950 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-orange-500">Financiamento</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight">Entenda o Minha Casa Minha Vida em Londrina e Cambé</h2>
                <p className="mt-4 text-lg leading-8 text-slate-600">
                  O programa federal oferece subsídios e taxas de juros reduzidas, além de permitir uso do FGTS como entrada. Nós acompanhamos cada etapa do processo para a sua aprovação.
                </p>
              </div>
              <div className="grid gap-6 rounded-[2rem] border border-slate-200/80 bg-slate-50 p-8 shadow-sm">
                <div className="rounded-3xl bg-orange-50 p-6">
                  <h3 className="text-xl font-semibold text-slate-950">Subsídios até R$ 47.500</h3>
                  <p className="mt-3 text-slate-600">Ajuda financeira para famílias com renda compatível, reduzindo o valor de entrada e parcelas.</p>
                </div>
                <div className="rounded-3xl bg-slate-100 p-6">
                  <h3 className="text-xl font-semibold text-slate-950">Menores taxas de juros</h3>
                  <p className="mt-3 text-slate-600">Taxas a partir de 4,5% ao ano + TR, com condições mais vantajosas que o mercado tradicional.</p>
                </div>
                <div className="rounded-3xl bg-orange-50 p-6">
                  <h3 className="text-xl font-semibold text-slate-950">Assessoria completa</h3>
                  <p className="mt-3 text-slate-600">Orientação desde a documentação inicial até a entrega das chaves.</p>
                </div>
              </div>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {faqItems.map((item) => (
                <div key={item.question} className="rounded-[2rem] border border-slate-200/80 bg-slate-50 p-6 shadow-sm">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-500">{item.question}</p>
                  <p className="mt-4 text-slate-700">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="bg-slate-950 px-6 py-20 text-slate-50 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-orange-300">Contato</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight">Vamos encontrar seu próximo imóvel</h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                  Faça uma simulação, tire dúvidas ou agende uma visita. Nossa equipe está pronta para oferecer atendimento personalizado e suporte completo na sua compra.
                </p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-[0_40px_80px_-40px_rgba(15,23,42,0.8)] backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="rounded-3xl bg-slate-800/80 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-orange-300">Telefone</p>
                    <a href="tel:+5543999999999" className="mt-3 block text-2xl font-semibold text-white">
                      (43) 99999-9999
                    </a>
                  </div>
                  <div className="rounded-3xl bg-slate-800/80 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-orange-300">E-mail</p>
                    <a href="mailto:contato@millacorretora.com.br" className="mt-3 block text-base font-semibold text-white">
                      contato@millacorretora.com.br
                    </a>
                  </div>
                  <div className="rounded-3xl bg-orange-500/10 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-orange-300">Localização</p>
                    <p className="mt-3 text-slate-200">Londrina, PR — Atendimento digital e presencial.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
