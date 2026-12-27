"use client";

import { useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { contact } from "@/lib/content";
import { useMotionPreferences } from "@/components/Providers";
import styles from "./Risograph.module.css";

export function Footer() {
  const lenis = useLenis();
  const { motionPaused } = useMotionPreferences();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = contact.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  function toTop(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    history.pushState(null, "", "#top");
    document.getElementById("top")?.focus({ preventScroll: true });
    if (lenis) lenis.scrollTo(0, { immediate: Boolean(motionPaused) });
    else window.scrollTo({ top: 0, behavior: motionPaused ? "instant" : "smooth" });
  }

  return (
    <footer id="contact" className={styles.hiSection} aria-labelledby="contact-heading">
      <a
        href="#top"
        onClick={toTop}
        className={styles.hiBadge}
        aria-label="CHEN Guang (陈光), back to top"
      >
        <span lang="zh">陈光</span>
      </a>

      <h2 id="contact-heading" className={styles.hiTitle} data-thread="say-hi">
        Say hi
      </h2>

      <p className={styles.hiCopy}>
        Always happy to chat about multimodal AI, human-centered systems, or research
        collaborations between Guangzhou and Hong Kong.
      </p>

      <div className={styles.hiEmailRow}>
        <a href={`mailto:${contact.email}`} className={styles.hiEmail}>
          {contact.email}
        </a>
        <button
          type="button"
          className={`riso-btn riso-btn-sm ${copied ? "riso-btn-active" : ""}`}
          onClick={copyEmail}
          aria-label="Copy official SCUT email"
        >
          {copied ? (
            <>
              <Check size={14} aria-hidden="true" /> Copied!
            </>
          ) : (
            <>
              <Copy size={14} aria-hidden="true" /> Copy email
            </>
          )}
        </button>
      </div>

      <nav className={styles.hiLinks} aria-label="Academic and social links">
        <a href={`mailto:${contact.email}`} className="riso-btn riso-btn-sm">
          Email <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a
          href={contact.scholar}
          target="_blank"
          rel="noopener noreferrer"
          className="riso-btn riso-btn-sm"
        >
          Google Scholar <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="riso-btn riso-btn-sm"
        >
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a
          href={contact.lab}
          target="_blank"
          rel="noopener noreferrer"
          className="riso-btn riso-btn-sm"
        >
          SCUT HCC Lab <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </nav>

      <div className={styles.hiBottom}>
        <span>© {new Date().getFullYear()} CHEN Guang · <span lang="zh">陈光</span></span>
        <a href="#top" onClick={toTop} className={styles.inlineLink}>
          Back to top <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
