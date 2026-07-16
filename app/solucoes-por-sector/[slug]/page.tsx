import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { DiagnosticBand } from "@/components/DiagnosticBand";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { sectors } from "@/data/platform";

export function generateStaticParams(){ return sectors.map(({slug})=>({slug})); }

export default async function SectorDetail({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const item=sectors.find(x=>x.slug===slug); if(!item) notFound();
  return <main>
    <PageHero code={`SECTOR / ${item.index}`} label={item.name} title={item.statement} text={item.description} image={item.slug==="naval-portos"?"/images/case-industrial-b.jpg":"/images/cimpor-plant.jpg"} />
    <section className="v2-section sector-detail-intro"><div className="v2-shell sector-three"><div><span className="tech-code">ASSETS / 01</span><h2>Ativos em análise</h2><ul>{item.assets.map(x=><li key={x}>{x}</li>)}</ul></div><div><span className="tech-code">PRESSURE / 02</span><h2>Pressões críticas</h2><ul>{item.pressures.map(x=><li key={x}>{x}</li>)}</ul></div><div><span className="tech-code">VALUE / 03</span><h2>Decisão protegida</h2><ul><li>Disponibilidade operacional</li><li>Vida útil do ativo</li><li>Previsibilidade de manutenção</li><li>Segurança da intervenção</li></ul></div></div></section>
    <section className="v2-section sector-approach"><div className="v2-shell"><SectionTitle code="APPROACH / 04" title="Como enquadramos um projeto neste sector." text="O processo é modular, mas não padronizado: cada etapa transforma informação de campo em decisão de engenharia." inverse /></div><div className="v2-shell approach-flow">{item.approach.map((x,i)=><article key={x}><span>0{i+1}</span><h3>{x}</h3><i /></article>)}</div><div className="v2-shell back-link inverse"><Link href="/solucoes-por-sector">← Voltar a todos os sectores</Link></div></section>
    <DiagnosticBand />
  </main>;
}
