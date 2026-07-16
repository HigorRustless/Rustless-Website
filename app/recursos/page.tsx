import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { DiagnosticBand } from "@/components/DiagnosticBand";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { glossary } from "@/data/platform";

const faq=[
  ["A Rustless substitui a pintura?","Não de forma genérica. A pintura atua como barreira superficial. A Rustless atua sobre a condição eletroquímica do ativo, podendo integrar uma estratégia complementar definida após diagnóstico."],
  ["Como é dimensionado um projeto?","O dimensionamento considera metal, geometria, continuidade elétrica, ambiente, estado corrosivo, acessibilidade e criticidade operacional."],
  ["A tecnologia pode ser aplicada em qualquer ativo?","A aplicação depende de enquadramento técnico e económico. A Rustless avalia ativos expostos, enterrados, submersos ou de difícil acesso sem assumir viabilidade universal."],
  ["Como são verificados os resultados?","Através de indicadores definidos para o ativo, que podem incluir leituras de potencial, medições de espessura, inspeção visual, registo fotográfico e relatórios periódicos."],
];

export default function ResourcesPage(){return <main>
  <PageHero code="KNOWLEDGE / 01" label="Recursos técnicos" title="Clareza técnica para decisões anticorrosivas." text="Princípios, terminologia, perguntas críticas e materiais para equipas de direção, engenharia e compras." image="/images/case-2022-b.jpg" />
  <section className="v2-section resource-paths"><div className="v2-shell"><SectionTitle code="LIBRARY / 01" title="Escolha a profundidade de que precisa." /></div><div className="v2-shell resource-grid"><Link href="/tecnologia"><span>01</span><h2>Fundamentos da tecnologia</h2><p>Princípio, arquitetura, componentes e comparação.</p><Arrow /></Link><Link href="/projectos-resultados"><span>02</span><h2>Casos documentados</h2><p>Contexto, resposta, indicadores e limitações.</p><Arrow /></Link><Link href="/contactos"><span>03</span><h2>Checklist de diagnóstico</h2><p>Informação necessária para avaliar um ativo.</p><Arrow /></Link></div></section>
  <section className="v2-section glossary-section"><div className="v2-shell glossary-layout"><SectionTitle code="GLOSSARY / 02" title="Linguagem comum entre engenharia e decisão." text="Definições práticas para reduzir ambiguidades nas primeiras fases de avaliação." /><div className="glossary-list">{glossary.map(([term,definition],i)=><div key={term}><span>0{i+1}</span><h3>{term}</h3><p>{definition}</p></div>)}</div></div></section>
  <section className="v2-section faq-deep"><div className="v2-shell faq-deep-grid"><SectionTitle code="FAQ / 03" title="Perguntas que devem ser feitas antes de decidir." inverse /><div>{faq.map(([q,a],i)=><details key={q} open={i===0}><summary><span>0{i+1}</span>{q}<b>+</b></summary><p>{a}</p></details>)}</div></div></section>
  <DiagnosticBand />
  </main>}
