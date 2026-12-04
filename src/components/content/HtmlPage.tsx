"use client";

import { useEffect, useRef } from "react";

import { wireAccordionGroup } from "@/components/content/wire-accordion-group";
import { wireHeaderChrome } from "@/components/content/wire-header-chrome";
import { wireHomeFaqToggle } from "@/components/content/wire-home-faq";
import { wireScrollReveal } from "@/components/content/wire-scroll-reveal";
import type { ParsedPage } from "@/lib/content/parse";

type HtmlPageProps = Pick<ParsedPage, "html" | "scripts" | "bodyClass">;

export default function HtmlPage({
  html,
  scripts,
  bodyClass,
}: HtmlPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    for (const script of scripts) {
      try {
        const run = new Function(script);
        run();
      } catch (error) {
        console.error("Page interactive script failed", error);
      }
    }

    const cleanupHeader = wireHeaderChrome(root);
    const cleanupAccordion = wireAccordionGroup(root);
    const cleanupFaq = wireHomeFaqToggle(root);
    const cleanupScrollReveal = wireScrollReveal(root);
    return () => {
      cleanupHeader();
      cleanupAccordion();
      cleanupFaq();
      cleanupScrollReveal();
    };
  }, [html, scripts]);

  return (
    <div ref={rootRef} className={bodyClass}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}