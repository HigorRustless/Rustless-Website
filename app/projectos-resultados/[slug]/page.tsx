import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DiagnosticBand } from "@/components/DiagnosticBand";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { projects } from "@/data/platform";
import { assetPath } from "@/lib/paths";

export function generateStaticParams(){return projects.map(({slug})=>({slug}));}

export default async function ProjectDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const item=projects.find(x=>x.slug===slug);if(!item)notFound();return <main>
  <PageHero code="CASE / DOCUMENTED" label={`${item.client} · ${item.environment}`} title={item.summary} text="Caso técnico documentado. Os indicadores correspondem ao ativo e ao período de acompanhamento descritos." image={item.image} />
  <section className="case-metric"><div className="v2-shell"><span>RESULTADO DOCUMENTADO</span><strong>{item.metric}</strong><p>{item.metricLabel}</p></div></section>
  <section className="v2-section case-narrative"><div className="v2-shell case-grid"><div><span className="tech-code">CONTEXT / 01</span><h2>Desafio</h2><p>{item.challenge}</p></div><div><span className="tech-code">RESPONSE / 02</span><h2>Resposta Rustless</h2><p>{item.response}</p></div></div></section>
  <section className="v2-section case-verification"><div className="v2-shell verification-grid"><div className="case-photo"><Image src={assetPath(item.image)} alt={`Aplicação Rustless — ${item.client}`} fill sizes="(max-width: 800px) 100vw, 48vw" /></div><div><SectionTitle code="VERIFY / 03" title="Como o resultado foi enquadrado." inverse /><ul>{item.verification.map((x,i)=><li key={x}><span>0{i+1}</span>{x}</li>)}</ul><p className="case-warning">Este resultado não constitui garantia de desempenho para outros ativos. A configuração, o ambiente e o plano de monitorização influenciam o comportamento de cada aplicação.</p></div></div></section>
  <div className="v2-shell back-link"><Link href="/projectos-resultados">← Voltar a projetos & resultados</Link></div><DiagnosticBand />
  </main>}
