import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { DiagnosticBand } from "@/components/DiagnosticBand";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { environments } from "@/data/platform";
import { assetPath } from "@/lib/paths";

export default function EnvironmentsPage() {
  return <main>
    <PageHero code="FIELD / 01" label="Soluções por ambiente" title="A corrosão muda com o meio. A engenharia também." text="Exposição, geometria, materiais, acesso e operação determinam a estratégia técnica para cada ativo." image="/images/case-industrial-b.jpg" />
    <section className="v2-section environment-catalog"><div className="v2-shell"><SectionTitle code="MAP / 01" title="Quatro contextos de aplicação. Um princípio configurável." text="Selecione o ambiente para analisar desafios, ativos enquadráveis e critérios de projeto." /></div>
      <div className="v2-shell catalog-grid">{environments.map(item=><Link href={`/solucoes-por-ambiente/${item.slug}`} className="catalog-item" key={item.slug}><div className="catalog-image"><Image src={assetPath(item.image)} alt={`Ambiente ${item.name}`} fill sizes="(max-width: 800px) 100vw, 50vw" /><span>{item.index} / FIELD</span></div><div className="catalog-copy"><h2>{item.name}</h2><strong>{item.short}</strong><p>{item.description}</p><span className="catalog-link">Analisar ambiente <Arrow /></span></div></Link>)}</div>
    </section>
    <DiagnosticBand title="O ambiente orienta a análise. O ativo define o projeto." />
  </main>;
}
