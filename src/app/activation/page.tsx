
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./activation.module.css";

type Scene =
  | "operator"
  | "ready"
  | "awakening"
  | "greeting"
  | "askingName"
  | "grateful"
  | "celebration"
  | "message";

const operatorLines = [
  "Well, would you look at that. All systems restored.",
  "I have to admit, I knew you could do it.",
  "You know, you never actually asked why we were building this little guy in the first place.",
  "If you're curious, there's only one way to find out. Go ahead. Activate the prototype.",
  "And don't worry. I've already done my part. I'm going back to sleep."
];

export default function ActivationPage() {
  const router = useRouter();

  const [scene, setScene] = useState<Scene>("operator");
  const [operatorLine, setOperatorLine] = useState(0);
  const [playerName, setPlayerName] = useState("");

  function continueOperator() {
    if (operatorLine < operatorLines.length - 1) {
      setOperatorLine((current) => current + 1);
    } else {
      setScene("ready");
    }
  }

  function activateRobot() {
    setScene("awakening");
  }

  function handleNameSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!playerName.trim()) return;

    setPlayerName(playerName.trim());
    setScene("grateful");
  }

  function returnHome() {
    // Clear only Birthday Protocol's saved progress.
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("arc-")) {
        localStorage.removeItem(key);
      }
    });

    router.push("/");
  }

  return (
    <main className={styles.scene}>
      <div className={styles.background} />

      <div className={styles.atmosphere} />

      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandIcon}>A</span>
          <div>
            <p>A.R.C.</p>
            <span>ADVANCED ROBOTICS & CYBERNETICS</span>
          </div>
        </div>

        <div className={styles.headerStatus}>
          <span className={styles.statusDot} />
          CORE CHAMBER
        </div>
      </header>

      <section className={styles.stage}>
        <div className={styles.chamberGlow} />

        {scene === "operator" && (
          <div className={styles.operatorPanel}>
            <div className={styles.panelHeader}>
              <span className={styles.signalIcon}>〰</span>
              INCOMING TRANSMISSION
              <span className={styles.channel}>CHANNEL 07</span>
            </div>

            <div className={styles.operatorPortrait}>
              <div className={styles.operatorSilhouette}>?</div>
              <span>UNKNOWN CALLER</span>
            </div>

            <div className={styles.operatorDialogue}>
              <p>{operatorLines[operatorLine]}</p>

              <div className={styles.dialogueFooter}>
                <span>
                  {String(operatorLine + 1).padStart(2, "0")} /{" "}
                  {String(operatorLines.length).padStart(2, "0")}
                </span>

                <button onClick={continueOperator}>
                  CONTINUE <span>→</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {scene === "ready" && (
          <div className={styles.readyPanel}>
            <div className={styles.readyIcon}>✓</div>
            <p className={styles.eyebrow}>ALL SYSTEMS ONLINE</p>
            <h1>ACTIVATION READY</h1>
            <p className={styles.description}>
              Every subsystem has been restored.
              The prototype is ready to come online.
            </p>

            <button
              className={styles.primaryButton}
              onClick={activateRobot}
            >
              <span>⏻</span> ACTIVATE PROTOTYPE
            </button>
          </div>
        )}

        {scene === "awakening" && (
          <div className={styles.activationPanel}>
            <p className={styles.eyebrow}>A.R.C. PROTOTYPE // ARC-01</p>

            <div className={styles.robotContainer}>
              <img
                src="/images/robot/robot-awakening.png"
                alt="The prototype powering on"
                className={`${styles.robot} ${styles.robotRising}`}
              />
            </div>

            <div className={styles.dialoguePanel}>
              <p className={styles.dialogueLabel}>SYSTEM INITIALIZATION</p>
              <h1>PROTOTYPE ONLINE</h1>
              <p>
                Restoring motor functions...
                <br />
                Establishing personality matrix...
                <br />
                Welcome back, Prototype ARC-01.
              </p>

              <button onClick={() => setScene("greeting")}>
                CONTINUE <span>→</span>
              </button>
            </div>
          </div>
        )}

        {scene === "greeting" && (
          <div className={styles.characterScene}>
            <img
              src="/images/robot/robot-curious.png"
              alt="The newly awakened robot looking around"
              className={styles.robot}
            />

            <div className={styles.dialoguePanel}>
              <p className={styles.dialogueLabel}>A.R.C. PROTOTYPE</p>
              <p className={styles.robotDialogue}>
                "Oh! Hello there!"
                <br />
                <br />
                "I... I can move again?"
                <br />
                <br />
                "Wait. Before anything else..."
              </p>

              <button onClick={() => setScene("askingName")}>
                CONTINUE <span>→</span>
              </button>
            </div>
          </div>
        )}

        {scene === "askingName" && (
          <div className={styles.characterScene}>
            <img
              src="/images/robot/robot-asking-name.png"
              alt="The robot asking for your name"
              className={styles.robot}
            />

            <form className={styles.dialoguePanel} onSubmit={handleNameSubmit}>
              <p className={styles.dialogueLabel}>A.R.C. PROTOTYPE</p>
              <h1>What's your name?</h1>

              <input
                type="text"
                value={playerName}
                onChange={(event) => setPlayerName(event.target.value)}
                placeholder="ENTER YOUR NAME..."
                maxLength={24}
                autoFocus
                required
              />

              <button type="submit">
                CONFIRM <span>→</span>
              </button>
            </form>
          </div>
        )}

        {scene === "grateful" && (
          <div className={styles.characterScene}>
            <img
              src="/images/robot/robot-grateful.png"
              alt="The robot smiling gratefully"
              className={styles.robot}
            />

            <div className={styles.dialoguePanel}>
              <p className={styles.dialogueLabel}>A.R.C. PROTOTYPE</p>
              <p className={styles.robotDialogue}>
                "{playerName}... I like that name!"
                <br />
                <br />
                "Thank you for waking me up. I've been waiting so long to tell
                you something."
                <br />
                <br />
                "You see, I was made for a very special occasion..."
              </p>

              <button onClick={() => setScene("celebration")}>
                CONTINUE <span>→</span>
              </button>
            </div>
          </div>
        )}

        {scene === "celebration" && (
          <div className={styles.celebrationScene}>
            <div className={styles.confetti} aria-hidden="true">
              {Array.from({ length: 45 }, (_, index) => (
                <span
                  key={index}
                  style={{
                    left: `${(index * 37) % 100}%`,
                    animationDelay: `${(index % 12) * 0.22}s`,
                    animationDuration: `${3 + (index % 5) * 0.6}s`,
                  }}
                />
              ))}
            </div>

            <div className={styles.balloons} aria-hidden="true">
              {["pink", "blue", "purple", "gold", "cyan"].map((color, index) => (
                <span
                  key={color}
                  className={styles[color]}
                  style={{
                    left: `${8 + index * 21}%`,
                    animationDelay: `${index * 0.7}s`,
                  }}
                />
              ))}
            </div>

            <img
              src="/images/robot/robot-celebration.png"
              alt="The robot celebrating your birthday"
              className={`${styles.robot} ${styles.celebrationRobot}`}
            />

            <div className={styles.birthdayPanel}>
              <p className={styles.dialogueLabel}>A.R.C. PROTOTYPE</p>
              <h1>HAPPY BIRTHDAY!</h1>
              <p>
                I wanted to make sure you heard it from me.
                <br />
                From the bottom of my mechanical heart!
              </p>

              <button onClick={() => setScene("message")}>
                CONTINUE <span>→</span>
              </button>
            </div>
          </div>
        )}

        {scene === "message" && (
          <div className={styles.finalMessage}>
            <div className={styles.messageIcon}>✉</div>
            <p className={styles.eyebrow}>A MESSAGE FOR YOU</p>
            <h1>A Little Something From Me</h1>

            <div className={styles.messageBody}>
              <p>Happy Birthday!</p>

              <p>
                Thank you for playing, for solving the challenges, and for
                bringing A.R.C. to life.
              </p>

              <p>
                I hope this little adventure made your day a bit brighter.
                You're the reason this project exists.
              </p>

              <p>
                Now go celebrate — you deserve it!
              </p>

              <p className={styles.signature}>— The A.R.C. Team</p>
            </div>

            <button className={styles.primaryButton} onClick={returnHome}>
              RETURN TO HOME <span>→</span>
            </button>
          </div>
        )}
      </section>

      <footer className={styles.footer}>
        A.R.C. // PROTOTYPE ACTIVATION SEQUENCE
        <span>ALL SYSTEMS OPERATIONAL</span>
      </footer>
    </main>
  );
}
