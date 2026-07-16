"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navigation } from "@/data/site";
import { assetPath } from "@/lib/paths";
import { Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-inner shell">
        <a className="brand" href="#inicio" aria-label="Rustless Technology — início" onClick={close}>
          <Image src={assetPath("/images/rustless-logo.svg")} alt="Rustless Technology" width={218} height={55} priority />
        </a>
        <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Navegação principal">
          {navigation.map((item) => <a key={item.href} href={item.href} onClick={close}>{item.label}</a>)}
          <a className="nav-login" href="https://app.rustless.com/">Área de cliente</a>
          <a className="button button-small" href="#diagnostico" onClick={close}>Avaliação técnica <Icon name="arrow" size={17} /></a>
        </nav>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"}>
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
      </div>
    </header>
  );
}
