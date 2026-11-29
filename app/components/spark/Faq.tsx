"use client";

import { useState } from "react";
import { faqs } from "./home-content";

/** FAQ accordion; several items can be open at once. */
export function Faq() {
  const [open, setOpen] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ul className="sp-faq">
      {faqs.map((faq, i) => {
        const isOpen = open.has(i);
        return (
          <li key={faq.question} className={`sp-faq__item${isOpen ? " is-open" : ""}`}>
            <button
              type="button"
              className="sp-faq__q"
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              onClick={() => toggle(i)}
            >
              <span>{faq.question}</span>
              <span className="sp-plus" aria-hidden="true" />
            </button>
            <div className="sp-faq__a" id={`faq-${i}`} role="region" inert={!isOpen}>
              <div>
                <div className="sp-faq__a-inner">
                  {faq.answer.map((para, p) => (
                    <p key={p}>
                      {para.map((part, k) =>
                        typeof part === "string" ? (
                          part
                        ) : (
                          <a key={k} href={part.href} target="_blank" rel="noopener noreferrer">
                            {part.label}
                          </a>
                        ),
                      )}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
