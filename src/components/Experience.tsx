"use client";

import { ArrowUpRight } from "lucide-react";
import { experience } from "@/lib/content";
import styles from "./Risograph.module.css";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className={styles.journeySection}>
      <h2 id="experience-heading" className={styles.sectionTitleCenter}>
        Along the way
      </h2>
      <p className={styles.journeySub}>
        Chongqing → Shenzhen → Hong Kong → Guangzhou
      </p>

      <ol className={styles.journeyRows}>
        {experience.map((item) => (
          <li key={`${item.date}-${item.role}`} className={styles.journeyItem}>
            <span className={styles.journeyDate}>{item.date}</span>
            <div className={styles.journeyMain}>
              <span className={styles.journeyRole}>
                {item.role}
                {item.current && <span className={styles.nowTag}>Now</span>}
              </span>
              <span className={styles.journeyOrg}>
                {item.org}
                {item.link && (
                  <>
                    {" · "}
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.inlineLink}
                    >
                      HCC Lab <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </>
                )}
              </span>
            </div>
            <span className={styles.journeyLoc}>{item.location}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
