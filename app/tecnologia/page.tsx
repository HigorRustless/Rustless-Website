import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { DiagnosticBand } from "@/components/DiagnosticBand";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { processSteps } from "@/data/platform";
import { assetPath } from "@/lib/paths";

const comparison = [
  ["Pintura / revestimento", "Barreira superficial", "Preparação e renovação por ciclos", "Complementar"],
  ["Galvanização / metalização", "Camada metálica protetora", "Reparação localizada e renovação", "Complementar"],
  ["Proteção catódica", "Polarização catódica", "Ânodos ou corrente impressa", "Aplicação distinta"],
  ["Rustless", "Estabilização eletroquímica", "Monitorização e acompanhamento", "Estratégia integrada"],
];

export default function TechnologyPage() {
  return <main>
    <PageHero code="TECH / 01" label="Tecnologia proprietária" title="Engenharia eletroquímica aplicada a ativos reais." text="Uma arquitetura modular que liga diagnóstico, Distribuição de Potencial (mA), instalação configurada e monitorização técnica." image="/images/field-technician.jpg" />

    <section className="v2-section principle-section" id="como-funciona">
      <div className="v2-shell principle-grid">
        <SectionTitle code="PRINCIPLE / 01" title="A Rustless atua sobre a condição eletroquímica do ativo." text="A tecnologia promove a Distribuição de Potencial (mA) através de pontos de ancoragem estrategicamente instalados, estabilizando eletroquimicamente a estrutura metálica e favorecendo a passivação." />
        <div className="principle-equation"><span>ENTRADA</span><strong>Ativo + meio + condição corrosiva</strong><i>↓</i><span>ENGENHARIA</span><strong>Zonas + circuitos + configuração</strong><i>↓</i><span>RESULTADO TÉCNICO</span><strong>Condição favorável à passivação</strong><small>Resultado a validar mediante avaliação e monitorização do ativo.</small></div>
      </div>
    </section>

    <section className="v2-section architecture-section" id="arquitetura">
      <div className="v2-shell"><SectionTitle code="SYSTEM / 02" title="Arquitetura distribuída. Configuração específica." text="Não existe proteção genérica. Cada instalação traduz as características do ativo numa topologia de proteção verificável." inverse /></div>
      <div className="v2-shell architecture-map">
        <div className="arch-node primary"><span>01</span><strong>Central Anticorrosiva</strong><small>Alimentação, controlo e módulos RAC</small></div>
        <div className="arch-line"><i /><b>Distribuição</b></div>
        <div className="arch-node"><span>02</span><strong>Circuitos</strong><small>Segmentação por zona e geometria</small></div>
        <div className="arch-line"><i /><b>Ancoragem</b></div>
        <div className="arch-node"><span>03</span><strong>Estrutura</strong><small>Pontos definidos em projeto</small></div>
        <div className="arch-line"><i /><b>Leitura</b></div>
        <div className="arch-node"><span>04</span><strong>Monitorização</strong><small>Indicadores e acompanhamento</small></div>
      </div>
      <div className="v2-shell architecture-spec"><span>CONFIG / 1–10 mA por ponto</span><span>POWER / 230 V · 50–60 Hz</span><span>OPERATION / CONTÍNUA</span><span>TOPOLOGY / MODULAR</span></div>
    </section>

    <section className="v2-section component-section">
      <div className="v2-shell component-grid">
        <div className="component-image"><Image src={assetPath("/images/rac-module.png")} alt="Módulo e Central Anticorrosiva Rustless" fill sizes="(max-width: 800px) 100vw, 50vw" /><span>RAC / SYSTEM HARDWARE</span></div>
        <div><SectionTitle code="HARDWARE / 03" title="Módulos RAC e Centrais Anticorrosivas." text="A configuração dos módulos, a composição da central, os circuitos e os pontos de ancoragem resultam da análise técnica do ativo." />
          <dl className="spec-table"><div><dt>Configuração</dt><dd>1–10 mA por ponto</dd></div><div><dt>Integração</dt><dd>Central modular por zonas</dd></div><div><dt>Sinalização</dt><dd>Indicação por canal</dd></div><div><dt>Proteção</dt><dd>Invólucro conforme ambiente</dd></div></dl>
        </div>
      </div>
    </section>

    <section className="v2-section comparison-deep" id="comparacao">
      <div className="v2-shell"><SectionTitle code="METHOD / 04" title="Métodos diferentes atuam em camadas diferentes." text="A decisão tecnicamente madura não procura um vencedor universal. Procura a estratégia adequada ao risco, ao ativo e ao ciclo de vida." /></div>
      <div className="v2-shell deep-table" role="table"><div className="deep-row head"><span>Método</span><span>Ação principal</span><span>Exigência recorrente</span><span>Relação com Rustless</span></div>{comparison.map(row => <div className={`deep-row ${row[0] === "Rustless" ? "highlight" : ""}`} key={row[0]}>{row.map((cell,i) => i===0?<strong key={cell}>{cell}</strong>:<span key={cell}>{cell}</span>)}</div>)}</div>
    </section>

    <section className="v2-section monitoring-section" id="monitorizacao">
      <div className="v2-shell monitoring-grid"><div><SectionTitle code="DATA / 05" title="Proteção contínua exige evidência contínua." text="Os indicadores são definidos após diagnóstico. O objetivo é permitir leitura técnica, aprendizagem e decisão ao longo do tempo." inverse /><Link className="v2-text-link light-link" href="/projectos-resultados">Ver casos documentados <Arrow /></Link></div>
        <div className="monitoring-timeline">{processSteps.map(([n,title,text])=><div key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
      </div>
    </section>
    <DiagnosticBand title="Queremos compreender o ativo antes de propor o sistema." />
  </main>;
}
