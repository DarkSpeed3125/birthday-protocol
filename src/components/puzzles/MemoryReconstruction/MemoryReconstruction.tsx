
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./MemoryReconstruction.module.css";

const STORAGE_KEY = "arc-memory-systems-completed";

type ModuleId = "azure" | "crimson" | "emerald" | "amber";

type MemoryModule = {
  id: ModuleId;
  name: string;
  color: string;
  description: string;
};

const modules: MemoryModule[] = [
  {
    id: "azure",
    name: "AZURE",
    color: "#43b9f0",
    description: "Memory module // A-01",
  },
  {
    id: "crimson",
    name: "CRIMSON",
    color: "#ef6478",
    description: "Memory module // C-02",
  },
  {
    id: "emerald",
    name: "EMERALD",
    color: "#48d49a",
    description: "Memory module // E-03",
  },
  {
    id: "amber",
    name: "AMBER",
    color: "#e9b65b",
    description: "Memory module // A-04",
  },
];

// The modules begin in a scrambled order.
const initialSequence: ModuleId[] = [
  "azure",
  "amber",
  "crimson",
  "emerald",
];

// The only sequence satisfying all four clues.
const correctSequence: ModuleId[] = [
  "crimson",
  "emerald",
  "azure",
  "amber",
];

export default function MemoryReconstruction() {
  const router = useRouter();

  const [sequence, setSequence] =
    useState<ModuleId[]>(initialSequence);

  const [selectedModule, setSelectedModule] =
    useState<ModuleId | null>(null);

  const [feedback, setFeedback] = useState("");
  const [completed, setCompleted] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load previously saved completion.
  useEffect(() => {
    const savedCompletion =
      localStorage.getItem(STORAGE_KEY) === "true";

    setCompleted(savedCompletion);
    setIsInitialized(true);
  }, []);

  const getModule = (id: ModuleId) =>
    modules.find((module) => module.id === id)!;

  const selectModule = (id: ModuleId) => {
    if (completed || !isInitialized) return;

    if (selectedModule === id) {
      setSelectedModule(null);
      return;
    }

    setSelectedModule(id);
    setFeedback("");
  };

  const placeModule = (targetIndex: number) => {
    if (!selectedModule || completed || !isInitialized) return;

    const selectedIndex = sequence.indexOf(selectedModule);

    if (selectedIndex === targetIndex) {
      setSelectedModule(null);
      return;
    }

    setSequence((current) => {
      const updated = [...current];

      const targetModule = updated[targetIndex];

      updated[targetIndex] = selectedModule;
      updated[selectedIndex] = targetModule;

      return updated;
    });

    setSelectedModule(null);
    setFeedback("");
  };

  const submitSequence = () => {
    if (completed || !isInitialized) return;

    const isCorrect = sequence.every(
      (module, index) => module === correctSequence[index]
    );

    if (isCorrect) {
      localStorage.setItem(STORAGE_KEY, "true");
      setCompleted(true);
      setSelectedModule(null);
      setFeedback("");
    } else {
      setFeedback(
        "SEQUENCE INVALID. The recovered memory modules do not match the required architecture. Review the diagnostic clues and try again."
      );
    }
  };

  const returnToTerminal = () => {
    router.push("/terminal");
  };

  return (
    <main className={styles.puzzle}>
      <div className={styles.backgroundGrid} />
      <div className={styles.ambientGlow} />
      <div className={styles.scanlines} />

      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <p>A.R.C. // MEMORY SYSTEMS</p>
          <h1>MEMORY RECONSTRUCTION</h1>
          <span>
            RECOVER THE PROTOTYPE'S FRAGMENTED MEMORY ARCHITECTURE
          </span>
        </div>

        <div className={styles.stationBadge}>
          STATION <strong>03</strong>
        </div>
      </header>

      <section className={styles.objectiveBar}>
        <div className={styles.objectiveIcon}>▤</div>
        <div>
          <strong>MISSION OBJECTIVE</strong>
          <p>
            Four memory modules have been scrambled. Use the
            diagnostic clues to reconstruct their original sequence.
          </p>
        </div>
      </section>

      <div className={styles.mainLayout}>
        <section className={styles.memoryPanel}>
          <div className={styles.panelHeading}>
            <div>
              <span className={styles.sectionLabel}>
                MEMORY ARCHITECTURE
              </span>
              <h2>MODULE SEQUENCE</h2>
            </div>

            <span
              className={`${styles.status} ${
                completed ? styles.statusComplete : ""
              }`}
            >
              <i />
              {completed ? "MEMORY RESTORED" : "SEQUENCE CORRUPTED"}
            </span>
          </div>

          <p className={styles.instruction}>
            Select a memory module, then select another position
            to exchange their locations.
          </p>

          <div className={styles.sequence}>
            {sequence.map((moduleId, index) => {
              const module = getModule(moduleId);
              const isSelected = selectedModule === moduleId;

              return (
                <button
                  key={index}
                  type="button"
                  className={`${styles.memorySlot} ${
                    isSelected ? styles.selectedSlot : ""
                  } ${completed ? styles.completedSlot : ""}`}
                  onClick={() => {
                    if (selectedModule) {
                      placeModule(index);
                    } else {
                      selectModule(moduleId);
                    }
                  }}
                  disabled={completed || !isInitialized}
                  aria-label={`Position ${index + 1}: ${module.name}`}
                >
                  <span className={styles.slotNumber}>
                    POSITION 0{index + 1}
                  </span>

                  <span
                    className={styles.moduleCore}
                    style={{
                      "--module-color": module.color,
                    } as React.CSSProperties}
                  >
                    <span className={styles.moduleInner} />
                  </span>

                  <strong>{module.name}</strong>
                  <small>{module.description}</small>

                  <span className={styles.slotIndicator}>
                    {isSelected ? "SELECTED" : `SLOT 0${index + 1}`}
                  </span>
                </button>
              );
            })}
          </div>

          <div className={styles.sequenceFooter}>
            <span>MEMORY BANK // 04 MODULES</span>
            <span>
              {selectedModule
                ? `SELECTED // ${getModule(selectedModule).name}`
                : "AWAITING INPUT"}
            </span>
          </div>

          {feedback && !completed && (
            <div className={styles.errorMessage}>
              <span>!</span>
              <p>{feedback}</p>
            </div>
          )}

          {completed && (
            <div className={styles.successMessage}>
              <span>◈</span>
              <div>
                <strong>MEMORY ARCHITECTURE RESTORED</strong>
                <p>
                  All four memory modules have been returned to
                  their correct positions. The subsystem is online.
                </p>
              </div>
            </div>
          )}

          <div className={styles.actionArea}>
            {!completed ? (
              <>
                <button
                  type="button"
                  className={styles.submitButton}
                  onClick={submitSequence}
                  disabled={!isInitialized || !!selectedModule}
                >
                  VERIFY MEMORY SEQUENCE <span>→</span>
                </button>

                {selectedModule && (
                  <p className={styles.selectionHint}>
                    Choose a destination position to place the selected module.
                  </p>
                )}
              </>
            ) : (
              <button
                type="button"
                className={styles.submitButton}
                onClick={returnToTerminal}
              >
                RETURN TO COMMAND TERMINAL <span>→</span>
              </button>
            )}
          </div>
        </section>

        <aside className={styles.sidebar}>
          <section className={styles.sidePanel}>
            <div className={styles.panelHeading}>
              <div>
                <span className={styles.sectionLabel}>
                  DIAGNOSTIC DATABASE
                </span>
                <h2>RECOVERY CLUES</h2>
              </div>
              <span className={styles.clueIcon}>⌘</span>
            </div>

            <div className={styles.clueList}>
              <div className={styles.clue}>
                <span>01</span>
                <p>
                  Azure isn't in the first or last position.
                </p>
              </div>

              <div className={styles.clue}>
                <span>02</span>
                <p>
                  Crimson must appear immediately before Emerald.
                </p>
              </div>

              <div className={styles.clue}>
                <span>03</span>
                <p>
                  Amber appears somewhere after Azure.
                </p>
              </div>

              <div className={styles.clue}>
                <span>04</span>
                <p>
                  Emerald isn't in the final position.
                </p>
              </div>
            </div>
          </section>

          <section className={styles.sidePanel}>
            <span className={styles.sectionLabel}>
              OPERATION STATUS
            </span>

            <div className={styles.diagnosticRow}>
              <span>Memory modules</span>
              <strong>04 DETECTED</strong>
            </div>

            <div className={styles.diagnosticRow}>
              <span>Sequence integrity</span>
              <strong className={completed ? styles.online : styles.offline}>
                {completed ? "RESTORED" : "CORRUPTED"}
              </strong>
            </div>

            <div className={styles.diagnosticRow}>
              <span>System access</span>
              <strong className={completed ? styles.online : styles.offline}>
                {completed ? "ONLINE" : "RESTRICTED"}
              </strong>
            </div>
          </section>

          <section className={styles.guidancePanel}>
            <span className={styles.sectionLabel}>FIELD GUIDANCE</span>
            <p>
              The clues describe relationships between positions,
              not necessarily the order in which the modules are listed.
            </p>
            <p>
              Crimson and Emerald must stay together, in that order.
              Use the other clues to determine where they belong.
            </p>
          </section>

          <button
            type="button"
            className={styles.returnButton}
            onClick={returnToTerminal}
          >
            ← RETURN TO TERMINAL
          </button>
        </aside>
      </div>

      <footer className={styles.footer}>
        <span>A.R.C. RESEARCH DIVISION</span>
        <span>STATION 03 // MEMORY SYSTEMS</span>
        <span>SECURE CONNECTION // ENCRYPTED</span>
      </footer>
    </main>
  );
}
