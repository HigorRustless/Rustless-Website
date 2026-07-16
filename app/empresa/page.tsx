import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { DiagnosticBand } from "@/components/DiagnosticBand";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { processSteps } from "@/data/platform";
import { assetPath } from "@/lib/paths";

export default function CompanyPage(){return <main>
  <PageHero code="RUSTLESS / 01" label="Empresa" title="Estratégia anticorrosiva antes de equipamento." text="Tecnologia proprietária, engenharia de aplicação e acompanhamento técnico reunidos numa empresa orientada à preservação de ativos." image="/images/field-team.jpg" />
  <section className="v2-section company-position"><div className="v2-shell company-position-grid"><span className="big-index">R/01</span><SectionTitle code="POSITION / 01" title="Proteger o que não pode falhar." text="A Rustless trabalha com estruturas e equipamentos cuja degradação afeta operação, segurança, investimento e continuidade. A proposta de valor não é vender um módulo: é estruturar uma estratégia de proteção técnica e economicamente enquadrável." /></div></section>
  <section className="v2-section company-field"><div className="v2-shell company-field-grid"><div className="company-photo"><Image src={assetPath("/images/field-technician.jpg")} alt="Engenharia Rustless em campo" fill sizes="(max-width: 800px) 100vw, 50vw" /><span>FIELD ENGINEERING / PORTUGAL</span></div><div><SectionTitle code="METHOD / 02" title="A engenharia começa onde o ativo está." text="Levantamento, análise, dimensionamento, instalação, configuração e monitorização formam um único processo." inverse /><div className="company-steps">{processSteps.map(([n,t,x])=><div key={n}><span>{n}</span><strong>{t}</strong><p>{x}</p></div>)}</div></div></div></section>
  <section className="v2-section global-section"><div className="v2-shell global-grid"><div><SectionTitle code="PRESENCE / 03" title="Capacidade internacional. Responsabilidade local." text="Presença e desenvolvimento de negócio em mercados industriais, com coordenação técnica e comercial adaptada a cada operação." /><Link className="v2-text-link" href="/contactos">Contactar equipa Europa <Arrow /></Link></div><div className="world-list"><div><span>PT</span><strong>Portugal</strong><small>Europa · Cascais</small></div><div><span>BR</span><strong>Brasil</strong><small>Origem tecnológica</small></div><div><span>US</span><strong>Estados Unidos</strong><small>Operação internacional</small></div><div><span>IT</span><strong>Itália</strong><small>Presença europeia</small></div><div><span>AO</span><strong>Angola</strong><small>África</small></div></div></div></section>
  <section className="v2-section purpose-section"><div className="v2-shell purpose-grid"><span className="tech-code">PURPOSE / 04</span><h2>Preservar é utilizar recursos naturais e energéticos com mais inteligência.</h2><p>Prolongar a vida útil dos ativos reduz substituições prematuras, intervenções recorrentes e consumo de materiais. O benefício ambiental deve ser demonstrado através do projeto e da operação, sem promessas absolutas.</p></div></section>
  <DiagnosticBand />
  </main>}
