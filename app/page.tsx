import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { DiagnosticBand } from "@/components/DiagnosticBand";
import { SectionTitle } from "@/components/SectionTitle";
import { environments, processSteps, projects, sectors } from "@/data/platform";
import { assetPath } from "@/lib/paths";

export default function Home() {
  return (
    <main>
      <section className="v2-hero">
        <div className="hero-technical-bg" />
        <div className="v2-shell v2-hero-grid">
          <div className="v2-hero-copy">
            <div className="hero-status"><i /> RUSTLESS / ENGINEERING SYSTEM / ONLINE</div>
            <h1>Corrosão é risco acumulado. <span>Proteção tem de ser estratégia.</span></h1>
            <p>Tecnologia proprietária, engenharia aplicada e monitorização contínua para prolongar a vida operacional de ativos metálicos críticos.</p>
            <div className="hero-buttons"><Link className="v2-button orange" href="/contactos">Avaliar um ativo <Arrow /></Link><Link className="v2-text-link light-link" href="/tecnologia">Compreender a tecnologia <Arrow /></Link></div>
            <div className="hero-audience"><span>Para quem decide</span><strong>Direção industrial</strong><strong>Engenharia & manutenção</strong><strong>Compras & financeiro</strong></div>
          </div>
          <div className="hero-visual">
            <Image src={assetPath("/images/field-technician.jpg")} alt="Técnico Rustless durante intervenção numa estrutura industrial" fill priority sizes="(max-width: 800px) 100vw, 48vw" />
            <div className="hero-image-shade" />
            <div className="potential-trace" aria-hidden="true"><svg viewBox="0 0 560 720"><path d="M-20 555C82 536 96 415 180 396s100 75 176 31 66-146 222-181" /><path d="M-10 588c135-20 151-105 238-106s103 65 177 15 91-151 172-166" /><circle cx="180" cy="396" r="7" /><circle cx="356" cy="427" r="7" /><circle cx="405" cy="497" r="7" /></svg></div>
            <div className="hero-readout"><span>Distribuição de Potencial</span><strong>mA</strong><div><i /><i /><i /><i /><i /><i /><i /></div><small>Configuração por ativo</small></div>
            <div className="hero-coordinate">38°43&apos;N / 09°25&apos;W<br />FIELD NODE / PT</div>
          </div>
        </div>
        <div className="v2-shell hero-foot"><span>Ativos expostos</span><span>Ativos enterrados</span><span>Ativos submersos</span><a href="#plataforma">Descer <b>↓</b></a></div>
      </section>

      <section className="decision-strip">
        <div className="v2-shell decision-grid">
          <div><span>Risco</span><strong>A falha não começa quando se torna visível.</strong></div>
          <div><span>Estratégia</span><strong>Diagnosticar, dimensionar, proteger e acompanhar.</strong></div>
          <div><span>Valor</span><strong>Vida útil, disponibilidade e previsibilidade.</strong></div>
        </div>
      </section>

      <section className="v2-section platform-section" id="plataforma">
        <div className="v2-shell">
          <SectionTitle code="PLATFORM / 01" title="Uma plataforma técnico-comercial. Não uma montra de equipamento." text="A Rustless integra quatro camadas de trabalho para transformar corrosão dispersa em decisão estruturada." />
          <div className="process-matrix">
            {processSteps.map(([number, title, text]) => <article key={number}><span>{number}</span><div className="process-node"><i /></div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="continuous-line"><span>ATIVO</span><i /><span>DIAGNÓSTICO</span><i /><span>PROJETO</span><i /><span>PROTEÇÃO</span><i /><span>EVIDÊNCIA</span></div>
        </div>
      </section>

      <section className="v2-section risk-audience-section">
        <div className="v2-shell split-heading">
          <SectionTitle code="RISK / 02" title="O mesmo processo corrosivo produz três decisões diferentes." />
          <p>O website organiza a informação de acordo com o que cada interveniente precisa de validar antes de avançar.</p>
        </div>
        <div className="v2-shell audience-rows">
          <article><span>01 / DIREÇÃO</span><h3>O que pode falhar — e qual é a consequência?</h3><p>Risco, disponibilidade, reputação, continuidade e valor protegido.</p><Link href="/projectos-resultados">Ver evidência <Arrow /></Link></article>
          <article><span>02 / ENGENHARIA</span><h3>Como funciona — e onde estão os limites?</h3><p>Princípio eletroquímico, critérios, compatibilidades e monitorização.</p><Link href="/tecnologia">Analisar tecnologia <Arrow /></Link></article>
          <article><span>03 / FINANCEIRO</span><h3>Como validar antes de escalar?</h3><p>Piloto técnico, implementação faseada e previsibilidade de investimento.</p><Link href="/contactos">Enquadrar projeto <Arrow /></Link></article>
        </div>
      </section>

      <section className="v2-section tech-preview">
        <div className="v2-shell tech-preview-grid">
          <div className="tech-copy">
            <SectionTitle code="TECH / 03" title="Atuar sobre a condição eletroquímica do ativo." text="A Distribuição de Potencial (mA) é promovida através de pontos de ancoragem definidos em projeto, favorecendo a estabilização e a passivação da estrutura metálica." inverse />
            <ul className="tech-spec-list"><li><span>01</span>Módulos eletrónicos anódicos configuráveis</li><li><span>02</span>Circuitos segmentados por zona de proteção</li><li><span>03</span>Monitorização e acompanhamento técnico</li></ul>
            <Link className="v2-button outline-light" href="/tecnologia">Explorar arquitetura <Arrow /></Link>
          </div>
          <div className="system-schematic" role="img" aria-label="Esquema conceptual do sistema Rustless">
            <div className="schematic-grid" />
            <div className="central-unit"><span>RUSTLESS</span><strong>CENTRAL<br />ANTICORROSIVA</strong><small>4 × RAC / CONFIG</small>{[1,2,3,4].map(i => <i key={i} />)}</div>
            <div className="metal-structure"><i /><i /><i /></div>
            <svg viewBox="0 0 700 520" aria-hidden="true"><path className="line-a" d="M182 312C280 312 271 150 398 150S489 269 634 202" /><path className="line-b" d="M182 330c95 0 120 72 231 63s101-106 221-93" /><circle cx="398" cy="150" r="7" /><circle cx="413" cy="393" r="7" /><circle cx="634" cy="202" r="7" /><circle cx="634" cy="300" r="7" /></svg>
            <div className="schematic-label label-a"><span>NODE / A</span><strong>Ponto de ancoragem</strong></div><div className="schematic-label label-b"><span>READ / mA</span><strong>Potencial distribuído</strong></div>
          </div>
        </div>
      </section>

      <section className="v2-section environment-preview">
        <div className="v2-shell split-heading">
          <SectionTitle code="FIELD / 04" title="A aplicação começa pelo ambiente. O projeto começa pelo ativo." text="Quatro realidades de exposição, sempre sujeitas a avaliação técnica." />
          <Link className="v2-text-link" href="/solucoes-por-ambiente">Todos os ambientes <Arrow /></Link>
        </div>
        <div className="v2-shell environment-list">
          {environments.map((item) => <Link href={`/solucoes-por-ambiente/${item.slug}`} key={item.slug} className="environment-row"><span>{item.index}</span><h3>{item.name}</h3><p>{item.short}</p><div className="env-thumb"><Image src={assetPath(item.image)} alt="" fill sizes="240px" /></div><Arrow /></Link>)}
        </div>
      </section>

      <section className="v2-section evidence-preview">
        <div className="v2-shell evidence-top"><SectionTitle code="EVIDENCE / 05" title="Alegações não protegem ativos. Evidência técnica, sim." text="Resultados associados a casos documentados, contexto de aplicação e acompanhamento no tempo." inverse /><Link className="v2-text-link light-link" href="/projectos-resultados">Explorar projetos <Arrow /></Link></div>
        <div className="v2-shell project-filmstrip">
          {projects.slice(0,3).map((project, index) => <Link href={`/projectos-resultados/${project.slug}`} className="film-item" key={project.slug}><div className="film-image"><Image src={assetPath(project.image)} alt={`Projeto ${project.client}`} fill sizes="(max-width: 800px) 100vw, 33vw" /><span>CASE / 0{index + 1}</span></div><div className="film-meta"><small>{project.environment}</small><h3>{project.client}</h3><strong>{project.metric}</strong><p>{project.metricLabel}</p><Arrow /></div></Link>)}
        </div>
        <p className="v2-shell evidence-note">Os resultados apresentados correspondem aos ativos monitorizados e não constituem garantia de desempenho para aplicações diferentes. Cada projeto exige avaliação própria.</p>
      </section>

      <section className="v2-section sector-preview">
        <div className="v2-shell sector-preview-grid">
          <div className="sector-sticky"><SectionTitle code="SECTORS / 06" title="Conhecimento de campo por realidade industrial." text="A tecnologia mantém o princípio. A engenharia muda com o processo, a exposição e a consequência de falha." /><Link className="v2-button dark" href="/solucoes-por-sector">Explorar sectores <Arrow /></Link></div>
          <div className="sector-index">{sectors.map(item => <Link href={`/solucoes-por-sector/${item.slug}`} key={item.slug}><span>{item.index}</span><h3>{item.name}</h3><p>{item.statement}</p><Arrow /></Link>)}</div>
        </div>
      </section>

      <DiagnosticBand />
    </main>
  );
}
