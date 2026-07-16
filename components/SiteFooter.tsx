import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/paths";

export function SiteFooter() {
  return (
    <footer className="v2-footer">
      <div className="v2-shell footer-grid">
        <div className="footer-identity">
          <Image src={assetPath("/images/rustless-logo.svg")} alt="Rustless Technology" width={218} height={55} />
          <p>Engenharia anticorrosiva aplicada à preservação de ativos metálicos críticos.</p>
        </div>
        <div className="footer-column"><span>Explorar</span><Link href="/tecnologia">Tecnologia</Link><Link href="/solucoes-por-ambiente">Ambientes</Link><Link href="/solucoes-por-sector">Sectores</Link><Link href="/projectos-resultados">Projetos</Link></div>
        <div className="footer-column"><span>Rustless</span><Link href="/empresa">Empresa</Link><Link href="/recursos">Recursos técnicos</Link><Link href="/contactos">Diagnóstico</Link><a href="https://app.rustless.com/">Área de cliente</a></div>
        <div className="footer-column"><span>Europa</span><p>Rua Lápis-Lazúli, 230, Loja 1<br />2785-812 Cascais, Portugal</p><a href="mailto:admin.eu@rustless.com">admin.eu@rustless.com</a><a href="tel:+351928331483">+351 928 331 483</a></div>
      </div>
      <div className="v2-shell footer-legal"><span>© {new Date().getFullYear()} Rustless Technology</span><span>Portugal · Brasil · Estados Unidos · Itália · Angola</span><div><a href="https://rustless.com/politicas/">Privacidade</a><a href="https://rustless.com/wp-content/uploads/Politica-de-Compliance-24.04.2026.pdf">Compliance</a></div></div>
    </footer>
  );
}
