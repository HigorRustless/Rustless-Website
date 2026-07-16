"use client";

import { FormEvent, useState } from "react";
import { Arrow } from "./Arrow";

export function ContactForm(){
  const [sent,setSent]=useState(false);
  function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setSent(true);}
  if(sent)return <div className="contact-success"><span>REQUEST / RECORDED</span><h2>Informação registada para avaliação.</h2><p>Esta demonstração ainda não está ligada ao CRM. Na versão de produção, a equipa receberá automaticamente os dados e anexos.</p><button onClick={()=>setSent(false)}>Registar outro ativo <Arrow /></button></div>;
  return <form className="v2-contact-form" onSubmit={submit}>
    <div className="form-section"><span>01 / CONTACTO</span><div className="fields"><label>Nome<input required name="nome" placeholder="Nome completo" /></label><label>Empresa<input required name="empresa" placeholder="Organização" /></label><label>Cargo<input required name="cargo" placeholder="Função" /></label><label>Email<input required name="email" type="email" placeholder="nome@empresa.pt" /></label><label>Telefone<input name="telefone" type="tel" placeholder="+351" /></label><label>País<input required name="pais" defaultValue="Portugal" /></label></div></div>
    <div className="form-section"><span>02 / ATIVO</span><div className="fields"><label>Sector<select required defaultValue=""><option value="" disabled>Selecionar sector</option><option>Naval & Portos</option><option>Papel & Celulose</option><option>Energia</option><option>Água & Saneamento</option><option>Indústria Pesada</option><option>Alimentar & Bebidas</option><option>Outro</option></select></label><label>Tipo de ativo<input required name="ativo" placeholder="Ex.: cobertura, tanque, grua" /></label><label>Ambiente<select required defaultValue=""><option value="" disabled>Selecionar ambiente</option><option>Exposto</option><option>Enterrado</option><option>Submerso</option><option>Difícil acesso</option></select></label><label>Prioridade<select required defaultValue=""><option value="" disabled>Selecionar prioridade</option><option>Em estudo</option><option>Próximos 3 meses</option><option>Intervenção prioritária</option></select></label><label className="wide">Contexto técnico<textarea required rows={5} placeholder="Descreva o ativo, o problema corrosivo, as limitações de acesso e o impacto operacional." /></label><label className="wide file-input">Fotografias ou desenhos<input type="file" multiple accept="image/*,.pdf,.dwg,.dxf" /><small>Imagens, PDF, DWG ou DXF</small></label></div></div>
    <label className="form-consent"><input type="checkbox" required /><span>Autorizo o tratamento dos dados para resposta a este pedido técnico.</span></label>
    <button className="v2-button orange form-submit" type="submit">Submeter avaliação <Arrow /></button>
  </form>
}
