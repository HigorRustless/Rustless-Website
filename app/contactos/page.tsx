import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";

export default function ContactsPage(){return <main>
  <PageHero code="DIAGNOSTIC / 01" label="Avaliação técnica" title="O primeiro passo não é uma proposta. É compreender o ativo." text="Partilhe o contexto técnico e operacional. A equipa Rustless utilizará a informação para enquadrar a viabilidade e o próximo passo." image="/images/case-industrial-a.jpg" />
  <section className="v2-section contact-page"><div className="v2-shell contact-layout"><aside><span className="tech-code">CONTACT / EUROPE</span><h2>Rustless Technology Lda</h2><p>Rua Lápis-Lazúli, 230, Loja 1<br />2785-812 Cascais, Portugal</p><a href="mailto:admin.eu@rustless.com">admin.eu@rustless.com</a><a href="tel:+351928331483">+351 928 331 483</a><div className="response-note"><span>PROCESSO</span><strong>Pedido → Qualificação → Diagnóstico → Projeto</strong><p>Os dados enviados devem ser ligados ao CRM antes da publicação comercial definitiva.</p></div></aside><ContactForm /></div></section>
  </main>}
