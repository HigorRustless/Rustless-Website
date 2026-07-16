import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { DiagnosticBand } from "@/components/DiagnosticBand";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { environments } from "@/data/platform";
import { assetPath } from "@/lib/paths";

export function generateStaticParams() { return environments.map(({slug})=>({slug})); }

export default async function EnvironmentDetail({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params; const item = environments.find(x=>x.slug===slug); if(!item) notFound();
  return <main>
    <PageHero code={`FIELD / ${item.index}`} label={`Ambiente ${item.name}`} title={item.title} text={item.description} image={item.image} />
    <section className="v2-section field-detail"><div className="v2-shell field-detail-grid"><SectionTitle code="CONTEXT / 01" title="O que torna este ambiente tecnicamente exigente." /><div className="numbered-list">{item.challenges.map((x,i)=><div key={x}><span>0{i+1}</span><strong>{x}</strong></div>)}</div></div></section>
    <section className="v2-section field-assets"><div className="v2-shell field-assets-grid"><div className="field-photo"><Image src={assetPath(item.image)} alt={`Aplicação em ambiente ${item.name}`} fill sizes="(max-width: 800px) 100vw, 48vw" /></div><div><SectionTitle code="ASSETS / 02" title="Ativos potencialmente enquadráveis." text="A lista representa famílias de aplicação. A viabilidade depende da avaliação técnica do ativo concreto." inverse /><ul>{item.applications.map(x=><li key={x}>{x}<Arrow /></li>)}</ul></div></div></section>
    <section className="v2-section criteria-section"><div className="v2-shell"><SectionTitle code="CRITERIA / 03" title="Critérios que orientam o diagnóstico." /></div><div className="v2-shell criteria-grid">{item.criteria.map((x,i)=><article key={x}><span>0{i+1}</span><h3>{x}</h3><p>Parâmetro a observar durante o levantamento e dimensionamento da solução.</p></article>)}</div><div className="v2-shell back-link"><Link href="/solucoes-por-ambiente">← Voltar a todos os ambientes</Link></div></section>
    <DiagnosticBand />
  </main>;
}
