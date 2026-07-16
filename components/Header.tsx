"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { assetPath } from "@/lib/paths";
import { Arrow } from "./Arrow";

const menus = {
  tecnologia: {
    label: "Tecnologia",
    href: "/tecnologia",
    intro: "Princípio, arquitetura, componentes e critérios de aplicação.",
    links: [["Como funciona", "/tecnologia#como-funciona"], ["Arquitetura do sistema", "/tecnologia#arquitetura"], ["Comparação técnica", "/tecnologia#comparacao"], ["Monitorização", "/tecnologia#monitorizacao"]],
  },
  solucoes: {
    label: "Soluções",
    href: "/solucoes-por-ambiente",
    intro: "Enquadramento por exposição e por realidade industrial.",
    links: [["Ambientes de aplicação", "/solucoes-por-ambiente"], ["Sectores industriais", "/solucoes-por-sector"], ["Exposto", "/solucoes-por-ambiente/exposto"], ["Submerso", "/solucoes-por-ambiente/submerso"]],
  },
  evidencia: {
    label: "Evidência",
    href: "/projectos-resultados",
    intro: "Resultados documentados, metodologia e aprendizagem de campo.",
    links: [["Projetos & resultados", "/projectos-resultados"], ["Sonae MC", "/projectos-resultados/sonae-mc"], ["Lisnave", "/projectos-resultados/lisnave"], ["Navigator", "/projectos-resultados/navigator"]],
  },
};

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<keyof typeof menus | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const close = () => { setMobileOpen(false); setActive(null); };

  return (
    <header className={`v2-header ${scrolled ? "scrolled" : ""}`} onMouseLeave={() => setActive(null)}>
      <div className="v2-shell v2-header-row">
        <Link href="/" className="v2-logo" onClick={close}><Image src={assetPath("/images/rustless-logo.svg")} alt="Rustless Technology" width={218} height={55} priority /></Link>
        <nav className={`v2-nav ${mobileOpen ? "open" : ""}`} aria-label="Navegação principal">
          {Object.entries(menus).map(([key, menu]) => (
            <div className="nav-group" key={key} onMouseEnter={() => setActive(key as keyof typeof menus)}>
              <Link href={menu.href} onClick={close}>{menu.label}<span>+</span></Link>
              <button aria-label={`Abrir menu ${menu.label}`} onClick={() => setActive(active === key ? null : key as keyof typeof menus)}>+</button>
            </div>
          ))}
          <Link href="/empresa" onClick={close}>Empresa</Link>
          <Link href="/recursos" onClick={close}>Recursos</Link>
        </nav>
        <Link className="header-cta" href="/contactos">Avaliar ativo <Arrow /></Link>
        <button className={`nav-toggle ${mobileOpen ? "open" : ""}`} onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-label="Abrir navegação"><i /><i /></button>
      </div>
      <div className={`mega-panel ${active ? "visible" : ""}`}>
        {active && <div className="v2-shell mega-grid">
          <div><span className="tech-code">EXPLORE / {active.toUpperCase()}</span><p>{menus[active].intro}</p><Link href={menus[active].href} onClick={close}>Ver visão geral <Arrow /></Link></div>
          <div className="mega-links">{menus[active].links.map(([label, href], i) => <Link href={href} key={href} onClick={close}><span>0{i + 1}</span>{label}<Arrow /></Link>)}</div>
          <div className="mega-signal"><span>RUSTLESS / ACTIVE</span><div className="signal-wave"><i /><i /><i /><i /><i /><i /></div><small>Distribuição de Potencial (mA)</small></div>
        </div>}
      </div>
    </header>
  );
}
