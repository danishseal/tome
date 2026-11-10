"use client";
import { useState } from "react";
import { FAQS } from "../../data/faq";
import { LogoMark, Wordmark } from "../logo";

function Question({
  question,
  answer,
  branded,
}: {
  question: string;
  answer: string;
  /** Render "Tome" in the question as the logo lockup. */
  branded: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <section className="site-rise__rise py-6">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-label={question}
          onClick={() => setOpen((value) => !value)}
          className="group flex w-full cursor-pointer items-center justify-between gap-6 text-left text-base leading-6 font-medium outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-border-strong"
        >
          {branded ? (
            <span aria-hidden="true" className="inline-flex items-center gap-2">
              What is
              <span className="inline-flex items-center gap-1.5">
                <LogoMark className="size-5 shrink-0" />
                <Wordmark className="h-3.5 w-auto overflow-visible text-text-primary" />
              </span>
              ?
            </span>
          ) : (
            question
          )}
          <span
            aria-hidden="true"
            className={`flex size-6 shrink-0 items-center justify-center text-xl leading-none text-text-tertiary transition-transform duration-300 motion-reduce:transition-none ${
              open ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </button>
      </h3>
      {/* Height animates through the grid track so the panel can stay auto-sized. */}
      <div
        role="region"
        inert={!open}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <p className="w-full pt-4 text-sm leading-7 whitespace-pre-line text-text-secondary">
            {answer}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section
      aria-labelledby="faq-preview-heading"
      className="mx-auto w-full max-w-[880px] px-6 pt-12 pb-4 md:px-10 md:pt-20 md:pb-6"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <h2
          id="faq-preview-heading"
          className="text-[28px] font-normal tracking-[-0.02em] text-text-primary"
        >
          Frequently asked questions
        </h2>
      </div>
      <div className="mt-6 divide-y divide-border-secondary border-y border-border-secondary">
        {FAQS.map((faq, index) => (
          <Question key={faq.question} {...faq} branded={index === 0} />
        ))}
      </div>
    </section>
  );
}
