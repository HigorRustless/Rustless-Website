"use client";

import { useState } from "react";
import { environments } from "@/data/site";
import { Icon } from "./Icon";

export function ApplicationExplorer() {
  const [active, setActive] = useState(environments[0].id);
  const current = environments.find((item) => item.id === active) ?? environments[0];

  return (
    <div className="application-explorer">
      <div className="application-tabs" role="tablist" aria-label="Ambientes de aplicação">
        {environments.map((item) => (
          <button key={item.id} role="tab" aria-selected={active === item.id} onClick={() => setActive(item.id)}>{item.label}</button>
        ))}
      </div>
      <div className="application-panel" role="tabpanel" key={current.id}>
        <div>
          <span className="kicker">{current.eyebrow}</span>
          <h3>{current.title}</h3>
          <p>{current.text}</p>
        </div>
        <ul>
          {current.items.map((item) => <li key={item}><Icon name="check" size={18} /> {item}</li>)}
        </ul>
        <a className="text-link" href="#diagnostico">Avaliar este ambiente <Icon name="arrow" size={18} /></a>
      </div>
    </div>
  );
}
