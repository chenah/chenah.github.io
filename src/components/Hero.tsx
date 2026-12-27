"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { contact, scholarProfile } from "@/lib/content";
import { TrackingEyes } from "@/components/TrackingEyes";
import { ThreeCitiesEmblem } from "@/components/ThreeCitiesEmblem";
import styles from "./Risograph.module.css";

export function Hero() {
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
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <header id="top" tabIndex={-1} className={styles.heroWrap}>
      <nav className={styles.topLinks} aria-label="Quick navigation">
        <a href="#story">Research</a>
        <a href="#publications">Papers</a>
        <a href="#projects">Figures</a>
        <a href="#experience">Journey</a>
        <a href="#contact">Say hi</a>
      </nav>

      <div className={styles.hello}>
        <div className={styles.helloPortrait} data-thread="hero-portrait">
          <ThreeCitiesEmblem />
        </div>

        <div className={styles.helloCopy}>
          <TrackingEyes className={styles.eyesWrap} />

          <h1 className={styles.lead} data-thread="hero-lead">
            Hi, I’m Guang.
          </h1>

          <p className={styles.introP}>
            I’m CHEN Guang (<span lang="zh">陈光</span>), a PhD student in Guangzhou building
            efficient multimodal AI and human-centered interactive systems.
          </p>
          <p className={styles.introP}>
            Currently at{" "}
            <a
              href={contact.lab}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.inlineLink}
            >
              SCUT’s Human-Centered AI Lab
            </a>
            , after four great years researching at PolyU in Hong Kong.
          </p>

          <div className={styles.heroEmailRow}>
            <a href={`mailto:${contact.email}`} className={styles.inlineLink}>
              {contact.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className={`${styles.tinyCopy} ${copied ? styles.tinyCopyDone : ""}`}
              aria-label="Copy official SCUT email"
            >
              {copied ? (
                <>
                  <Check size={12} aria-hidden="true" /> Copied
                </>
              ) : (
                <>
                  <Copy size={12} aria-hidden="true" /> Copy
                </>
              )}
            </button>
          </div>

          <div className={styles.heroPills}>
            <a
              href={contact.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="riso-btn riso-btn-sm"
            >
              Google Scholar <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="#publications" className="riso-btn riso-btn-sm">
              Papers ({scholarProfile.publicationCount}) ↓
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
