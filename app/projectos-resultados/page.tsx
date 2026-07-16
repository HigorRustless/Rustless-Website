import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { DiagnosticBand } from "@/components/DiagnosticBand";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { projects } from "@/data/platform";
import { assetPath } from "@/lib/paths";

export default function ProjectsPage(){return <main>
  <PageHero code="EVIDENCE / 01" label="Projetos & resultados" title="Evidência técnica para decisões que não admitem promessas vagas." text="Contexto, intervenção, monitorização e leitura prudente dos resultados documentados." image="/images/field-team.jpg" />
  <section className="v2-section projects-index"><div className="v2-shell"><SectionTitle code="CASES / 01" title="Ativos diferentes. A mesma disciplina de validação." text="Cada resultado pertence ao seu contexto técnico e não deve ser extrapolado sem diagnóstico." /></div>
    <div className="v2-shell projects-stack">{projects.map((item,i)=><Link href={`/projectos-resultados/${item.slug}`} key={item.slug} className="project-row"><div className="project-row-image"><Image src={assetPath(item.image)} alt={`Projeto ${item.client}`} fill sizes="(max-width: 800px) 100vw, 34vw" /><span>CASE / 0{i+1}</span></div><div className="project-row-copy"><small>{item.context} · {item.environment}</small><h2>{item.client}</h2><p>{item.summary}</p><strong>{item.metric}</strong><span>{item.metricLabel}</span></div><Arrow /></Link>)}</div>
  </section><DiagnosticBand title="O próximo caso começa com um diagnóstico tecnicamente honesto." />
  </main>}
