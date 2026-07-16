import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { DiagnosticBand } from "@/components/DiagnosticBand";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { sectors } from "@/data/platform";

export default function SectorsPage() {
  return <main>
    <PageHero code="SECTOR / 01" label="Soluções por sector" title="A tecnologia mantém o princípio. A engenharia adapta-se à operação." text="Cada indústria combina exposição, criticidade, acesso, materiais e restrições operacionais de forma diferente." image="/images/cimpor-plant.jpg" />
    <section className="v2-section sector-catalog"><div className="v2-shell split-heading"><SectionTitle code="INDEX / 01" title="Realidades industriais que exigem proteção contínua." text="Explore ativos, pressões corrosivas e abordagem de projeto por sector." /><span className="catalog-count">06<br /><small>sectores</small></span></div>
      <div className="v2-shell sector-catalog-list">{sectors.map(item=><Link href={`/solucoes-por-sector/${item.slug}`} key={item.slug}><span>{item.index}</span><div><h2>{item.name}</h2><p>{item.statement}</p></div><Arrow /></Link>)}</div>
    </section>
    <DiagnosticBand title="O processo industrial determina as restrições do projeto." />
  </main>;
}
