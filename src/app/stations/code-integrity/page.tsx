
"use client";

import { useState } from "react";
import Link from "next/link";
import LegacyCode from "@/components/puzzles/LegacyCode/LegacyCode";
import styles from "./page.module.css";

export default function CodeIntegrityPage() {
  const [isRestored, setIsRestored] = useState(false);

  return (
    <main className={styles.stationPage}>
      <div className={styles.ambientGlow} />
      <div className={styles.gridOverlay} />
      <div className={styles.scanlines} />

      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>A</div>
          <div>
            <h1>A.R.C.</h1>
            <span>RESEARCH DIVISION</span>
          </div>
        </div>

        <div className={styles.headerRight}>
          <span className={styles.connectionDot} />
          SECURE CONNECTION
        </div>
      </header>

      <section className={styles.content}>
        <Link href="/terminal" className={styles.backLink}>
          <span>←</span> RETURN TO COMMAND TERMINAL
        </Link>

        <div className={styles.stationHeading}>
          <div>
            <p className={styles.eyebrow}>
              FACILITY NETWORK // RECOVERY STATION 01
            </p>
            <h2>CODE INTEGRITY</h2>
            <p className={styles.subtitle}>
              Restore the prototype's original programming.
            </p>
          </div>

          <div
            className={`${styles.stationStatus} ${
              isRestored ? styles.restored : ""
            }`}
          >
            <span />
            {isRestored ? "SUBSYSTEM RESTORED" : "SUBSYSTEM OFFLINE"}
          </div>
        </div>

        <div className={styles.stationInfo}>
          <div className={styles.infoIcon}>{"</>"}</div>
          <div>
            <p className={styles.infoTitle}>RECOVERY PROTOCOL // CI-001</p>
            <p className={styles.infoDescription}>
              The prototype's original code has been fragmented. A recovered
              data sequence may contain the key to restoring its integrity.
              Reconstruct the sequence to remove the corruption.
            </p>
          </div>
        </div>

        <section className={styles.puzzleSection}>
          <div className={styles.puzzleSectionHeader}>
            <div>
              <p className={styles.eyebrow}>MANUAL RECOVERY INTERFACE</p>
              <h3>SEQUENCE RECONSTRUCTION</h3>
            </div>

            <div className={styles.challengeNumber}>CHALLENGE 01 / 04</div>
          </div>

          <LegacyCode onComplete={() => setIsRestored(true)} />
        </section>

        {isRestored && (
          <div className={styles.completionBanner}>
            <div className={styles.completionIcon}>✓</div>
            <div>
              <p className={styles.completionTitle}>
                CODE INTEGRITY SUCCESSFULLY RESTORED
              </p>
              <p className={styles.completionText}>
                The first subsystem is operational. One step closer to
                bringing the prototype online.
              </p>
            </div>
            <Link href="/terminal" className={styles.returnButton}>
              RETURN TO MAP <span>→</span>
            </Link>
          </div>
        )}
      </section>

      <footer className={styles.footer}>
        <span>A.R.C. RESEARCH DIVISION</span>
        <span>STATION 01 // CODE INTEGRITY</span>
        <span>EST. 2049</span>
      </footer>
    </main>
  );
}
