"use client";

import { FormEvent, useState } from "react";
import { Icon } from "./Icon";

const sectors = ["Naval & Portos", "Papel & Celulose", "Energia", "Água & Saneamento", "Indústria Pesada", "Alimentar & Bebidas", "Outro"];

export function DiagnosticForm() {
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    window.dispatchEvent(new CustomEvent("rustless:tracking", { detail: { event: "form_diagnostico_submit" } }));
  };

  if (sent) return (
    <div className="form-success" role="status">
      <span className="success-icon"><Icon name="check" size={30} /></span>
      <span className="kicker">Pedido registado</span>
      <h3>Obrigado. A avaliação começa pela compreensão do activo.</h3>
      <p>A equipa Rustless analisará a informação técnica e entrará em contacto para definir o próximo passo.</p>
      <button className="text-link" onClick={() => { setSent(false); setStep(1); }}>Registar outro activo <Icon name="arrow" size={18} /></button>
    </div>
  );

  return (
    <form className="diagnostic-form" onSubmit={submit} onFocus={() => window.dispatchEvent(new CustomEvent("rustless:tracking", { detail: { event: "form_diagnostico_start" } }))}>
      <div className="form-progress" aria-label={`Passo ${step} de 2`}><span style={{ width: `${step * 50}%` }} /></div>
      <div className="form-step-label">0{step} / 02</div>
      {step === 1 ? (
        <div className="form-grid">
          <label>Nome<input required name="nome" autoComplete="name" placeholder="O seu nome" /></label>
          <label>Empresa<input required name="empresa" autoComplete="organization" placeholder="Empresa" /></label>
          <label>Cargo<input required name="cargo" autoComplete="organization-title" placeholder="Função" /></label>
          <label>Email profissional<input required type="email" name="email" autoComplete="email" placeholder="nome@empresa.pt" /></label>
          <label>Telefone<input required type="tel" name="telefone" autoComplete="tel" placeholder="+351" /></label>
          <label>País<input required name="pais" autoComplete="country-name" defaultValue="Portugal" /></label>
          <div className="form-actions full"><span>Informação de contacto</span><button type="button" className="button" onClick={() => setStep(2)}>Continuar <Icon name="arrow" /></button></div>
        </div>
      ) : (
        <div className="form-grid">
          <label>Sector<select required name="sector" defaultValue=""><option value="" disabled>Seleccionar</option>{sectors.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Tipo de activo<input required name="activo" placeholder="Ex.: cobertura, tanque, grua" /></label>
          <label>Ambiente<select required name="ambiente" defaultValue=""><option value="" disabled>Seleccionar</option><option>Exposto</option><option>Enterrado</option><option>Submerso</option><option>Difícil acesso</option></select></label>
          <label>Urgência<select required name="urgencia" defaultValue=""><option value="" disabled>Seleccionar</option><option>Em avaliação</option><option>Próximos 3 meses</option><option>Intervenção prioritária</option></select></label>
          <label className="full">Problema principal<textarea required name="mensagem" rows={4} placeholder="Descreva o estado do activo, o processo corrosivo e os constrangimentos operacionais." /></label>
          <label className="file-field full"><Icon name="upload" /><span><strong>Possui fotografias ou desenhos?</strong><small>Anexar imagens, PDF, DWG ou DXF</small></span><input type="file" name="ficheiros" multiple accept="image/*,.pdf,.dwg,.dxf" /></label>
          <label className="consent full"><input required type="checkbox" /> <span>Autorizo o tratamento dos dados para resposta a este pedido técnico.</span></label>
          <div className="form-actions full"><button type="button" className="button button-ghost" onClick={() => setStep(1)}>Voltar</button><button className="button" type="submit">Solicitar avaliação <Icon name="arrow" /></button></div>
        </div>
      )}
    </form>
  );
}
