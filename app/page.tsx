import Image from "next/image";
import { ApplicationExplorer } from "@/components/ApplicationExplorer";
import { DiagnosticForm } from "@/components/DiagnosticForm";
import { FAQ } from "@/components/FAQ";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { PotentialDiagram } from "@/components/PotentialDiagram";
import { comparison, evidence, sectors, strategySteps } from "@/data/site";
import { assetPath } from "@/lib/paths";

function SectionIntro({ kicker, title, text, light = false }: { kicker: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className={`section-intro ${light ? "light" : ""}`}>
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="inicio">
        <section className="hero">
          <Image className="hero-image" src={assetPath("/images/port-structure.jpg")} alt="Estrutura portuária e navio em ambiente marítimo" fill priority sizes="100vw" />
          <div className="hero-overlay" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orbit orbit-one" aria-hidden="true" /><div className="hero-orbit orbit-two" aria-hidden="true" />
          <div className="shell hero-inner">
            <div className="hero-copy">
              <div className="eyebrow"><span /> Engenharia anticorrosiva aplicada</div>
              <h1>Corrosão não é apenas manutenção. <em>É risco operacional.</em></h1>
              <p>A Rustless aplica tecnologia proprietária, engenharia e monitorização contínua para proteger activos metálicos críticos e reduzir a progressão corrosiva.</p>
              <div className="hero-actions">
                <a className="button" href="#diagnostico">Solicitar avaliação técnica <Icon name="arrow" /></a>
                <a className="button button-outline" href="#tecnologia">Ver como funciona</a>
              </div>
            </div>
            <aside className="hero-console" aria-label="Âmbito da solução">
              <div className="console-header"><span>RUSTLESS / SYSTEM</span><span className="live-dot">Operação contínua</span></div>
              <div className="console-main">
                <div><small>Princípio</small><strong>Distribuição de Potencial</strong><span>Configuração em mA</span></div>
                <div className="console-gauge"><span>mA</span><i /><i /><i /><i /><i /></div>
              </div>
              <div className="console-environments"><span>Exposto</span><span>Enterrado</span><span>Submerso</span></div>
            </aside>
          </div>
          <div className="hero-footer shell">
            <span>Protecção estratégica para activos metálicos críticos</span>
            <a href="#risco">Explorar a estratégia <span>↓</span></a>
          </div>
        </section>

        <section className="signal-strip" aria-label="Diferenciais Rustless">
          <div className="shell signal-grid">
            <div><span>01</span><strong>Tecnologia proprietária</strong><small>Sistema configurável</small></div>
            <div><span>02</span><strong>Engenharia aplicada</strong><small>Projecto por activo</small></div>
            <div><span>03</span><strong>Instalação modular</strong><small>Escala progressiva</small></div>
            <div><span>04</span><strong>Acompanhamento</strong><small>Decisão suportada por dados</small></div>
          </div>
        </section>

        <section className="section risk-section" id="risco">
          <div className="shell risk-layout">
            <div className="risk-copy">
              <SectionIntro kicker="O problema começa antes" title="Quando a corrosão aparece, o activo já está a perder valor." text="A degradação compromete mais do que a superfície metálica: afecta integridade, segurança, disponibilidade, planeamento financeiro e continuidade operacional." />
              <div className="risk-list">
                {["Integridade estrutural", "Disponibilidade operacional", "Previsibilidade da manutenção", "CAPEX e OPEX", "Segurança e continuidade"].map((item, index) => <div key={item}><span>0{index + 1}</span>{item}</div>)}
              </div>
            </div>
            <div className="risk-image-wrap">
              <Image src={assetPath("/images/industrial-application.png")} alt="Instalação industrial com estruturas metálicas expostas" fill sizes="(max-width: 900px) 100vw, 42vw" />
              <div className="risk-image-note"><span>Activo crítico</span><strong>O custo real inclui o que deixa de operar.</strong></div>
              <div className="image-crosshair" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="section cost-section">
          <div className="shell">
            <SectionIntro kicker="Impacto económico" title="O custo da corrosão não está todo no orçamento." text="O custo visível é apenas uma parte da exposição. A análise correcta inclui os efeitos operacionais e o risco acumulado ao longo da vida útil." />
            <div className="cost-board">
              <div className="cost-column visible-cost">
                <span className="cost-label">Custo visível</span>
                <h3>Intervenção directa</h3>
                <ul><li>Pintura e reparação</li><li>Mão de obra e materiais</li><li>Inspecções e acessos</li></ul>
              </div>
              <div className="cost-divider"><span>+</span></div>
              <div className="cost-column hidden-cost">
                <span className="cost-label">Custo oculto</span>
                <h3>Impacto na operação</h3>
                <ul><li>Paragens e perda produtiva</li><li>Falhas não planeadas</li><li>Substituição antecipada</li><li>Risco estrutural</li><li>Perda de vida útil</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section comparison-section">
          <div className="shell comparison-layout">
            <SectionIntro kicker="Métodos tradicionais" title="Pintar, reparar e repetir não é estratégia suficiente." text="Pinturas, galvanização, metalização e revestimentos continuam a ter valor. A limitação surge quando assumem, isoladamente, toda a responsabilidade pela protecção anticorrosiva." light />
            <div className="comparison-table" role="table" aria-label="Comparação entre métodos de protecção anticorrosiva">
              <div className="comparison-row comparison-head" role="row"><span>Método</span><span>Acção principal</span><span>Manutenção</span><span>Relação</span></div>
              {comparison.map((item) => <div className={`comparison-row ${item.method === "Rustless" ? "is-rustless" : ""}`} role="row" key={item.method}><strong>{item.method}</strong><span>{item.action}</span><span>{item.maintenance}</span><span>{item.rustless}</span></div>)}
            </div>
          </div>
        </section>

        <section className="paradigm-section">
          <div className="shell paradigm-grid">
            <div><span>De</span><strong>Manutenção reactiva</strong><p>Corrigir depois de degradar, com ciclos condicionados pelo dano.</p></div>
            <div className="paradigm-arrow"><Icon name="arrow" size={34} /></div>
            <div><span>Para</span><strong>Protecção contínua</strong><p>Gerir o risco, proteger valor e acompanhar o comportamento do activo.</p></div>
          </div>
        </section>

        <section className="section strategy-section" id="estrategia">
          <div className="shell">
            <div className="strategy-heading">
              <SectionIntro kicker="Estratégia Rustless" title="Uma estratégia anticorrosiva completa, não apenas um equipamento." text="Cada projecto liga diagnóstico, engenharia, instalação e monitorização num ciclo técnico orientado à vida útil operacional." />
              <a className="text-link" href="#diagnostico">Iniciar diagnóstico <Icon name="arrow" /></a>
            </div>
            <div className="strategy-steps">
              {strategySteps.map((step, index) => (
                <article key={step.number}>
                  <div className="step-top"><span>{step.number}</span>{index < strategySteps.length - 1 && <i />}</div>
                  <h3>{step.title}</h3><p>{step.text}</p>
                </article>
              ))}
            </div>
            <div className="strategy-continuum">Levantamento <span>→</span> Análise <span>→</span> Dimensionamento <span>→</span> Configuração <span>→</span> Relatórios <span>→</span> Acompanhamento</div>
          </div>
        </section>

        <section className="section technology-section" id="tecnologia">
          <div className="shell technology-layout">
            <div className="technology-copy">
              <SectionIntro kicker="Tecnologia" title="A Rustless actua sobre a condição electroquímica do activo." text="A tecnologia promove a Distribuição de Potencial (mA) através de pontos de ancoragem estrategicamente instalados, estabilizando electroquimicamente a estrutura metálica e favorecendo a passivação." light />
              <div className="technology-points">
                <div><span>01</span><p><strong>Módulos configuráveis</strong> para o activo e para as condições de exposição.</p></div>
                <div><span>02</span><p><strong>Circuitos de distribuição</strong> ligados a pontos de ancoragem definidos em projecto.</p></div>
                <div><span>03</span><p><strong>Monitorização técnica</strong> com indicadores estabelecidos após diagnóstico.</p></div>
              </div>
              <p className="technical-note"><Icon name="shield" /> Não há protecção genérica. Há projecto técnico dimensionado para cada activo.</p>
            </div>
            <PotentialDiagram />
          </div>
        </section>

        <section className="section applications-section" id="aplicacoes">
          <div className="shell applications-layout">
            <div>
              <SectionIntro kicker="Aplicações" title="Activos expostos, enterrados, submersos ou de difícil acesso." text="A modularidade permite enquadrar diferentes geometrias, materiais, escalas e ambientes. A viabilidade é sempre confirmada por diagnóstico técnico." />
              <ApplicationExplorer />
            </div>
            <div className="sector-rail">
              <span className="kicker">Sectores</span>
              {sectors.map((sector, index) => <a key={sector} href="#diagnostico"><span>0{index + 1}</span>{sector}<Icon name="arrow" size={18} /></a>)}
            </div>
          </div>
        </section>

        <section className="section evidence-section" id="resultados">
          <div className="shell">
            <div className="evidence-heading">
              <SectionIntro kicker="Evidência técnica" title="Dados documentados para suportar decisões anticorrosivas." text="A prova é construída através de diagnóstico, indicadores definidos, monitorização e acompanhamento no tempo — não através de promessas genéricas." light />
              <div className="evidence-badge"><span>Casos</span><strong>Monitorizados</strong></div>
            </div>
            <div className="evidence-grid">
              {evidence.map((item) => <article key={item.client}><span className="evidence-label">{item.label}</span><h3>{item.client}</h3><strong className="evidence-metric">{item.metric}</strong><p>{item.detail}</p><small>{item.note}</small><a href="#diagnostico" aria-label={`Solicitar informação sobre o caso ${item.client}`}><Icon name="arrow" /></a></article>)}
            </div>
            <p className="evidence-disclaimer">Resultados correspondem a casos técnicos documentados e não constituem garantia de desempenho para outros activos. Cada aplicação requer avaliação e dimensionamento próprios.</p>
          </div>
        </section>

        <section className="section models-section">
          <div className="shell models-layout">
            <SectionIntro kicker="Modelos de aplicação" title="Começar com a escala adequada ao risco e à decisão." text="A Rustless pode enquadrar a implementação de acordo com a criticidade do activo, maturidade da análise e estratégia de investimento." />
            <div className="model-cards">
              <article><span>01</span><h3>Compra da solução</h3><p>Implementação dimensionada para o activo e integrada no plano de protecção da organização.</p></article>
              <article><span>02</span><h3>Serviço / aluguer</h3><p>Modelo orientado à previsibilidade operacional e ao acompanhamento técnico continuado.</p></article>
              <article className="featured"><span>03</span><h3>Piloto técnico</h3><p>Validação controlada da aplicabilidade e dos indicadores antes de uma expansão.</p><a href="#diagnostico">Avaliar piloto <Icon name="arrow" size={18} /></a></article>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="shell faq-layout">
            <div><SectionIntro kicker="Questões técnicas" title="Decidir com clareza começa pelas perguntas certas." text="Respostas objectivas para os primeiros critérios de avaliação. O enquadramento final depende sempre do activo e do ambiente." /><a className="text-link" href="mailto:admin.eu@rustless.com">Colocar uma questão técnica <Icon name="arrow" size={18} /></a></div>
            <FAQ />
          </div>
        </section>

        <section className="section diagnostic-section" id="diagnostico">
          <div className="shell diagnostic-layout">
            <div className="diagnostic-copy">
              <span className="kicker">Próximo passo</span>
              <h2>Começamos por um activo crítico.</h2>
              <p>A avaliação técnica permite validar a viabilidade, dimensionar a solução e estimar o impacto operacional e económico.</p>
              <div className="diagnostic-contact"><span>Contacto Europa</span><a href="mailto:admin.eu@rustless.com">admin.eu@rustless.com</a><a href="tel:+351928331483">+351 928 331 483</a></div>
            </div>
            <DiagnosticForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-main">
          <div className="footer-brand"><Image src={assetPath("/images/rustless-logo.svg")} alt="Rustless Technology" width={218} height={55} /><p>Estratégia anticorrosiva, tecnologia proprietária e engenharia aplicada para proteger o que não pode falhar.</p></div>
          <div><span>Navegação</span><a href="#estrategia">Estratégia</a><a href="#tecnologia">Tecnologia</a><a href="#aplicacoes">Aplicações</a><a href="#resultados">Resultados</a></div>
          <div><span>Europa</span><p>Rua Lápis-Lazúli, 230, Loja 1<br />2785-812 Cascais, Portugal</p><a href="mailto:admin.eu@rustless.com">admin.eu@rustless.com</a></div>
          <div><span>Presença</span><p>Portugal · Brasil · Estados Unidos<br />Itália · Angola</p><a href="#diagnostico">Solicitar avaliação</a></div>
        </div>
        <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Rustless Technology. Todos os direitos reservados.</span><div><a href="https://rustless.com/politicas/">Privacidade</a><a href="https://rustless.com/wp-content/uploads/Politica-de-Compliance-24.04.2026.pdf">Compliance</a></div></div>
      </footer>
    </>
  );
}
