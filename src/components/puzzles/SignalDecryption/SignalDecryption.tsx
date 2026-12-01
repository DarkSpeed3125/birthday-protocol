"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./SignalDecryption.module.css";

const STORAGE_KEY = "arc-signal-decryption-completed";

export default function SignalDecryption() {
  const router = useRouter();

  const [isInitialized, setIsInitialized] = useState(false);
  const [researchLogOpen, setResearchLogOpen] = useState(false);
  const [decodedMessage, setDecodedMessage] = useState("");
  const [authorizationCode, setAuthorizationCode] = useState("");
  const [feedback, setFeedback] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const savedCompletion = localStorage.getItem(STORAGE_KEY) === "true";

    if (savedCompletion) {
      setCompleted(true);
    }

    setIsInitialized(true);
  }, []);

  const normalizedMessage = decodedMessage
    .trim()
    .toUpperCase()
    .replace(/[.!?]/g, "");

  const submitDecodedMessage = () => {
    if (!researchLogOpen) {
      setFeedback("RESEARCH LOG REQUIRED. Recover the encryption method first.");
      return;
    }

    if (normalizedMessage === "PLEASE WAKE ME") {
      setFeedback("");
      setDecodedMessage("PLEASE WAKE ME");
      setFeedback("MESSAGE DECRYPTED. Authorization sequence recovered.");
    } else {
      setFeedback(
        "DECRYPTION FAILED. Check the recovered research log and reverse the cipher shift."
      );
    }
  };

  const submitAuthorizationCode = () => {
    if (normalizedMessage !== "PLEASE WAKE ME") {
      setFeedback("DECRYPT THE TRANSMISSION BEFORE submitting authorization.");
      return;
    }

    if (authorizationCode.replace(/\D/g, "") !== "729") {
      setFeedback("ACCESS DENIED. Authorization sequence is incorrect.");
      return;
    }

    localStorage.setItem(STORAGE_KEY, "true");
    setCompleted(true);
    setFeedback("");
  };

  const resetPuzzle = () => {
    setResearchLogOpen(false);
    setDecodedMessage("");
    setAuthorizationCode("");
    setFeedback("");
  };

  if (!isInitialized) {
    return <main className={styles.loadingScreen}>INITIALIZING SIGNAL TERMINAL...</main>;
  }

  return (
    <main className={styles.puzzle}>
      <div className={styles.backgroundGrid} />
      <div className={styles.ambientGlow} />

      <header className={styles.topHeader}>
        <div className={styles.titleBlock}>
          <p>A.R.C. // COMMUNICATION SYSTEMS</p>
          <h1>SIGNAL DECRYPTION</h1>
          <span className={styles.headerSubtitle}>
            RECOVER THE PROTOTYPE'S ORIGINAL COMMUNICATION PROTOCOL
          </span>
        </div>

        <div className={styles.stationBadge}>
          STATION <strong>04</strong>
        </div>
      </header>

      <div className={styles.objectiveBar}>
        <span className={styles.objectiveIcon}>⌁</span>
        <div>
          <strong>MISSION OBJECTIVE</strong>
          <p>
            Decode the intercepted transmission and recover the authorization
            sequence required to restore communications.
          </p>
        </div>
      </div>

      {completed ? (
        <section className={styles.completionPanel}>
          <div className={styles.completionIcon}>✓</div>
          <p className={styles.sectionLabel}>COMMUNICATIONS RESTORED</p>
          <h2>PROTOCOL RECOVERY SUCCESSFUL</h2>
          <p className={styles.completionText}>
            The corrupted transmission has been decoded. The prototype's
            communication system is online.
          </p>

          <div className={styles.recoveredMessage}>
            <span>INCOMING MESSAGE // PROTOTYPE</span>
            <strong>Can... you hear me?</strong>
          </div>

          <div className={styles.completionActions}>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => router.push("/terminal")}
            >
              RETURN TO TERMINAL <span>→</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          <div className={styles.mainLayout}>
            <section className={styles.signalPanel}>
              <div className={styles.panelHeading}>
                <div>
                  <span className={styles.sectionLabel}>INTERCEPTED DATA</span>
                  <h2>INCOMING TRANSMISSION</h2>
                </div>
                <span className={styles.corruptedStatus}>
                  <i /> CORRUPTED
                </span>
              </div>

              <div className={styles.signalMonitor}>
                <div className={styles.monitorTop}>
                  <span>CHANNEL // 0405</span>
                  <span>ENCRYPTION // UNKNOWN</span>
                </div>

                <div className={styles.waveform} aria-label="Corrupted signal waveform">
                  {Array.from({ length: 48 }, (_, index) => (
                    <i
                      key={index}
                      style={{
                        height: `${12 + ((index * 17 + 23) % 55)}%`,
                      }}
                    />
                  ))}
                </div>

                <div className={styles.signalDivider} />

                <span className={styles.transmissionLabel}>
                  ENCRYPTED MESSAGE
                </span>

                <div className={styles.encryptedMessage}>
                  <p>DFFHVV FRGH: 7-2-9</p>
                  <p>SOHDVH ZDNH PH.</p>
                </div>

                <div className={styles.monitorBottom}>
                  <span>DATA PACKETS: 02</span>
                  <span>DECODING REQUIRED</span>
                </div>
              </div>

              <div className={styles.signalNote}>
                <span>!</span>
                <p>
                  The message appears to contain an authorization code and a
                  secondary communication. The encryption method is unknown.
                </p>
              </div>

              <section className={styles.logPanel}>
                <div className={styles.logHeading}>
                  <div>
                    <span className={styles.sectionLabel}>RECOVERED FILE</span>
                    <h3>RESEARCH LOG // 04-B</h3>
                  </div>
                  <span className={researchLogOpen ? styles.fileRecovered : styles.fileLocked}>
                    {researchLogOpen ? "FILE RECOVERED" : "FILE AVAILABLE"}
                  </span>
                </div>

                {!researchLogOpen ? (
                  <>
                    <p>
                      An archived research file may contain information about
                      the prototype's legacy communication system.
                    </p>
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={() => {
                        setResearchLogOpen(true);
                        setFeedback("");
                      }}
                    >
                      OPEN RESEARCH LOG <span>→</span>
                    </button>
                  </>
                ) : (
                  <div className={styles.researchLog}>
                    <div className={styles.logFileHeader}>
                      <span>ARCHIVE // LEGACY COMMUNICATION TESTS</span>
                      <span>RECOVERED</span>
                    </div>
                    <p>
                      "For legacy communication tests, the A.R.C. prototype
                      uses a <strong>Caesar cipher</strong>. Each transmitted
                      letter is shifted <strong>three positions forward</strong>{" "}
                      in the alphabet."
                    </p>
                    <p>
                      "To recover the original message, reverse the shift.
                      Move each letter three positions backward."
                    </p>
                    <div className={styles.logExample}>
                      <span>EXAMPLE</span>
                      <strong>D → A</strong>
                      <strong>E → B</strong>
                      <strong>F → C</strong>
                    </div>
                  </div>
                )}
              </section>
            </section>

            <aside className={styles.consolePanel}>
              <div className={styles.panelHeading}>
                <div>
                  <span className={styles.sectionLabel}>MANUAL INPUT</span>
                  <h2>DECRYPTION CONSOLE</h2>
                </div>
              </div>

              <div className={styles.stepIndicator}>
                <div className={researchLogOpen ? styles.stepComplete : styles.stepActive}>
                  <span>{researchLogOpen ? "✓" : "01"}</span>
                  <div>
                    <strong>RECOVER METHOD</strong>
                    <small>{researchLogOpen ? "RESEARCH LOG FOUND" : "AWAITING FILE"}</small>
                  </div>
                </div>
                <div className={styles.stepConnector} />
                <div className={normalizedMessage === "PLEASE WAKE ME" ? styles.stepComplete : styles.stepActive}>
                  <span>{normalizedMessage === "PLEASE WAKE ME" ? "✓" : "02"}</span>
                  <div>
                    <strong>DECRYPT MESSAGE</strong>
                    <small>{normalizedMessage === "PLEASE WAKE ME" ? "MESSAGE RECOVERED" : "AWAITING INPUT"}</small>
                  </div>
                </div>
                <div className={styles.stepConnector} />
                <div className={completed ? styles.stepComplete : styles.stepActive}>
                  <span>{completed ? "✓" : "03"}</span>
                  <div>
                    <strong>RESTORE PROTOCOL</strong>
                    <small>{completed ? "SYSTEM ONLINE" : "AWAITING CODE"}</small>
                  </div>
                </div>
              </div>

              <div className={styles.inputSection}>
                <label htmlFor="decoded-message">01 // DECODED MESSAGE</label>
                <p>
                  Reverse the three-letter shift and enter the recovered
                  secondary message.
                </p>
                <input
                  id="decoded-message"
                  type="text"
                  value={decodedMessage}
                  onChange={(event) => {
                    setDecodedMessage(event.target.value);
                    setFeedback("");
                  }}
                  placeholder="ENTER DECODED MESSAGE"
                  disabled={!researchLogOpen}
                  autoComplete="off"
                />
                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={submitDecodedMessage}
                  disabled={!researchLogOpen}
                >
                  VERIFY DECRYPTION <span>→</span>
                </button>
              </div>

              <div className={styles.inputSection}>
                <label htmlFor="authorization-code">02 // AUTHORIZATION CODE</label>
                <p>
                  Enter the numeric sequence recovered from the transmission.
                </p>
                <input
                  id="authorization-code"
                  type="text"
                  inputMode="numeric"
                  value={authorizationCode}
                  onChange={(event) => {
                    setAuthorizationCode(event.target.value);
                    setFeedback("");
                  }}
                  placeholder="___"
                  maxLength={3}
                  disabled={normalizedMessage !== "PLEASE WAKE ME"}
                  autoComplete="off"
                />
                <button
                  type="button"
                  className={styles.primaryButton}
                  onClick={submitAuthorizationCode}
                  disabled={normalizedMessage !== "PLEASE WAKE ME"}
                >
                  RESTORE COMMUNICATIONS <span>→</span>
                </button>
              </div>

              {feedback && (
                <div className={styles.feedback} role="status">
                  <span>!</span>
                  {feedback}
                </div>
              )}

              <div className={styles.consoleFooter}>
                <span>SYSTEM ACCESS // RESTRICTED</span>
                <span>PROTOCOL 04.05</span>
              </div>
            </aside>
          </div>

          <div className={styles.bottomActions}>
            <button
              type="button"
              className={styles.resetButton}
              onClick={resetPuzzle}
            >
              ↻ RESET INPUTS
            </button>
            <button
              type="button"
              className={styles.returnButton}
              onClick={() => router.push("/terminal")}
            >
              ← RETURN TO TERMINAL
            </button>
          </div>
        </>
      )}

      <footer className={styles.bottomFooter}>
        <span>A.R.C. RESEARCH DIVISION</span>
        <span>STATION 04 // SIGNAL DECRYPTION</span>
        <span>SECURE CHANNEL // 0405</span>
      </footer>
    </main>
  );
}