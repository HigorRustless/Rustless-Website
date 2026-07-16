"use client";

import { useState } from "react";
import { faqs } from "@/data/site";
import { Icon } from "./Icon";

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {faqs.map((faq, index) => (
        <div className={`faq-item ${open === index ? "is-open" : ""}`} key={faq.question}>
          <button aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
            <span>{faq.question}</span><span className="faq-icon"><Icon name="plus" size={20} /></span>
          </button>
          <div className="faq-answer"><p>{faq.answer}</p></div>
        </div>
      ))}
    </div>
  );
}
