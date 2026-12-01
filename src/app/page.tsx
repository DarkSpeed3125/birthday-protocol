
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

type OpeningPhase = "boot" | "alert" | "briefing" | "reveal" | "mission";

const bootMessages = [
  "Establishing secure connection...",
  "Connecting to A.R.C. mainframe...",
  "Power distribution ........ ONLINE",
  "Research database ........ ONLINE",
  "Prototype diagnostics ..... RUNNING",
  "Scanning core programming...",
];

export default function Home() {
  const [phase, setPhase] = useState<OpeningPhase>("boot");
  const [bootIndex, setBootIndex] = useState(0);
  const [authorized, setAuthorized] = useState(false);

  const router = useRouter();

  // Automated laboratory initialization
  useEffect(() => {
    if (phase !== "boot") return;

    if (bootIndex >= bootMessages.length) {
      const timeout = setTimeout(() => {
        setPhase("alert");
      }, 1200);

      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setBootIndex((current) => current + 1);
    }, 850);

    return () => clearTimeout(timeout);
  }, [phase, bootIndex]);

  const authorizeAccess = () => {
    setAuthorized(true);
    setPhase("reveal");
  };

  const enterMission = () => {
    router.push("/terminal");
  };

  return (
    <main className={styles.container}>
      {/* Laboratory atmosphere */}
      <div className={styles.ambientGlow} />
      <div className={styles.gridOverlay} />
      <div className={styles.scanlines} />

      {/* Facility header */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>A</div>
          <div>
            <h2>A.R.C.</h2>
            <span>ADVANCED ROBOTICS & CYBERNETICS</span>
          </div>
        </div>

        <div className={styles.headerStatus}>
          <span className={styles.statusDot} />
          RESEARCH FACILITY
        </div>
      </header>

      {/* Main content */}
      <section className={styles.content}>

        {/* PHASE 1: BOOT SEQUENCE */}
        {phase === "boot" && (
          <div className={styles.bootScreen}>
            <div className={styles.bootIcon}>
              <div className={styles.outerRing} />
              <div className={styles.innerRing} />
              <span>A</span>
            </div>

            <p className={styles.eyebrow}>
              A.R.C. CENTRAL MAINFRAME
            </p>

            <h1>
              INITIALIZING
              <span> SYSTEMS</span>
            </h1>

            <div className={styles.bootTerminal}>
              <div className={styles.terminalHeader}>
                <span>SYSTEM LOG</span>
                <span>BOOT SEQUENCE 01</span>
              </div>

              <div className={styles.bootMessages}>
                {bootMessages.slice(0, bootIndex).map((message, index) => (
                  <p key={index}>
                    <span className={styles.logPrefix}>[SYS]</span>
                    {message}
                    {index < 4 && (
                      <span className={styles.online}> OK</span>
                    )}
                  </p>
                ))}

                {bootIndex < bootMessages.length && (
                  <span className={styles.cursor}>_</span>
                )}
              </div>

              <div className={styles.progressTrack}>
                <div
                  className={styles.progressFill}
                  style={{
                    width: `${(bootIndex / bootMessages.length) * 100}%`,
                  }}
                />
              </div>

              <span className={styles.progressLabel}>
                {Math.round((bootIndex / bootMessages.length) * 100)}%
                COMPLETE
              </span>
            </div>
          </div>
        )}

        {/* PHASE 2: VIRUS DETECTION */}
        {phase === "alert" && (
          <div className={`${styles.panel} ${styles.alertScreen}`}>
            <div className={styles.warningIcon}>!</div>

            <p className={`${styles.eyebrow} ${styles.dangerText}`}>
              CRITICAL SYSTEM ALERT
            </p>

            <h1>
              UNAUTHORIZED
              <span className={styles.dangerText}> CODE DETECTED</span>
            </h1>

            <p className={styles.description}>
              An unidentified program has infiltrated the prototype's
              central programming.
            </p>

            <div className={styles.alertLog}>
              <p><span>!</span> Unknown virus signature identified.</p>
              <p><span>!</span> Core programming compromised.</p>
              <p><span>!</span> Four subsystems reporting errors.</p>
              <p><span>!</span> Automatic recovery unsuccessful.</p>
            </div>

            <div className={styles.alertFooter}>
              <span className={styles.blinkingDot} />
              FACILITY OPERATING IN RESTRICTED MODE
            </div>

            <button
              className={styles.primaryButton}
              onClick={() => setPhase("briefing")}
            >
              REVIEW CLASSIFIED TRANSMISSION
              <span>→</span>
            </button>
          </div>
        )}

        {/* PHASE 3: CLASSIFIED BRIEFING */}
        {phase === "briefing" && (
          <div className={`${styles.panel} ${styles.briefingScreen}`}>
            <div className={styles.classifiedHeader}>
              <span>SECURE TRANSMISSION</span>
              <span className={styles.restricted}>RESTRICTED ACCESS</span>
            </div>

            <p className={styles.eyebrow}>
              TEMPORARY RESEARCH AUTHORIZATION
            </p>

            <h1>CLASSIFIED ACCESS REQUEST</h1>

            <div className={styles.divider} />

            <div className={styles.briefingBody}>
              <p className={styles.recipient}>
                TO: AUTHORIZED RESEARCH CANDIDATE
              </p>

              <p>
                An unusual situation has developed within our robotics
                division.
              </p>

              <p>
                Our latest experimental project has suffered a critical
                system breach. An unidentified virus has infiltrated its
                programming, compromising several essential subsystems.
              </p>

              <p>
                Our internal recovery attempts have been unsuccessful.
                We require outside assistance to restore the prototype
                before its core programming is permanently damaged.
              </p>

              <p>
                You have been selected to assist in this recovery
                operation. Temporary facility access has been granted
                in your name.
              </p>

              <p className={styles.finalMessage}>
                Further details will be disclosed upon authorization.
              </p>
            </div>

            <div className={styles.authorization}>
              <span>AWAITING AUTHORIZATION</span>

              <button
                className={styles.primaryButton}
                onClick={authorizeAccess}
              >
                AUTHORIZE ACCESS
                <span>→</span>
              </button>

              <span className={styles.smallText}>
                BY CONTINUING, YOU ACCEPT TEMPORARY RESEARCH CLEARANCE.
              </span>
            </div>
          </div>
        )}

        {/* PHASE 4: ROBOT REVEAL */}
        {phase === "reveal" && (
          <div className={`${styles.panel} ${styles.revealScreen}`}>
            <p className={styles.eyebrow}>PROJECT DATABASE // ENTRY 001</p>

            <h1>
              EXPERIMENTAL
              <span> PROTOTYPE</span>
            </h1>

            <p className={styles.description}>
              Welcome, authorized engineer. Your assigned project
              is now accessible.
            </p>

            <div className={styles.robotChamber}>
              <div className={styles.chamberGrid} />

              <div className={styles.chamberLight} />

              <div className={styles.robot}>
                <div className={styles.robotAntenna} />
                <div className={styles.robotHead}>
                  <div className={styles.robotEyes}>
                    <span />
                    <span />
                  </div>
                  <div className={styles.robotMouth} />
                </div>
                <div className={styles.robotNeck} />
                <div className={styles.robotBody}>
                  <div className={styles.robotCore} />
                </div>
                <div className={styles.robotFeet}>
                  <span />
                  <span />
                </div>
              </div>

              <div className={styles.chamberLabel}>
                PROTOTYPE // UNIT 001
              </div>
            </div>

            <div className={styles.projectStatus}>
              <div>
                <span>PROTOTYPE STATUS</span>
                <strong className={styles.dangerText}>INACTIVE</strong>
              </div>

              <div>
                <span>CORE PROGRAMMING</span>
                <strong className={styles.dangerText}>CORRUPTED</strong>
              </div>

              <div>
                <span>COMMUNICATION</span>
                <strong className={styles.dangerText}>OFFLINE</strong>
              </div>

              <div>
                <span>RECOVERY STATIONS</span>
                <strong>04 REQUIRED</strong>
              </div>
            </div>

            <button
              className={styles.primaryButton}
              onClick={() => setPhase("mission")}
            >
              VIEW MISSION OBJECTIVE
              <span>→</span>
            </button>
          </div>
        )}

        {/* PHASE 5: MISSION OBJECTIVE */}
        {phase === "mission" && (
          <div className={`${styles.panel} ${styles.missionScreen}`}>
            <div className={styles.successIcon}>✓</div>

            <p className={styles.eyebrow}>A.R.C. RESEARCH DIVISION</p>

            <h1>
              YOUR MISSION
              <span> BEGINS HERE.</span>
            </h1>

            <p className={styles.description}>
              The prototype's core programming has been divided into
              four recoverable subsystems. Each requires manual
              intervention to restore.
            </p>

            <div className={styles.objectiveList}>
              <div><span>01</span> Restore code integrity</div>
              <div><span>02</span> Reconstruct power regulation</div>
              <div><span>03</span> Recover memory systems</div>
              <div><span>04</span> Restore communication protocols</div>
            </div>

            <div className={styles.missionFooter}>
              <span className={styles.statusDot} />
              ALL FOUR STATIONS REQUIRED
            </div>

            <button
              className={styles.primaryButton}
              onClick={enterMission}
            >
              ACCESS COMMAND TERMINAL
              <span>→</span>
            </button>
          </div>
        )}

      </section>

      {/* Facility footer */}
      <footer className={styles.footer}>
        <span>A.R.C. RESEARCH DIVISION</span>
        <span>SECURE CONNECTION // ENCRYPTED</span>
        <span>EST. 2049</span>
      </footer>
    </main>
  );
}
