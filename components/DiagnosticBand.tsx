import Link from "next/link";
import { Arrow } from "./Arrow";

export function DiagnosticBand({ title = "Começamos por um ativo crítico." }: { title?: string }) {
  return (
    <section className="diagnostic-band">
      <div className="v2-shell diagnostic-band-grid">
        <span className="tech-code">NEXT / 01</span>
        <h2>{title}</h2>
        <p>Validar aplicabilidade, definir critérios de projeto e enquadrar o impacto operacional e económico.</p>
        <Link className="v2-button light" href="/contactos">Solicitar avaliação técnica <Arrow /></Link>
      </div>
    </section>
  );
}
