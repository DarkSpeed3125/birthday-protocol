
"use client";

import { useEffect, useState } from "react";
import styles from "./LegacyCode.module.css";

type LegacyCodeProps = {
  onComplete?: () => void;
};

type CodeFragment = {
  id: number;
  x: number;
  y: number;
  length: number;
  angle: number;
  isDecoy: boolean;
};

const STORAGE_KEY = "arc-code-integrity-completed";

// Nine fragments form TEN.
// Six distracting fragments must be removed.
const fragments: CodeFragment[] = [
  // T — actual letter
  { id: 1, x: 5, y: 23, length: 14.5, angle: 0, isDecoy: false },
  { id: 2, x: 12.2, y: 23, length: 54, angle: 90, isDecoy: false },

  // T — distracting fragments
  { id: 3, x: 3.4, y: 23, length: 54, angle: 90, isDecoy: true },
  { id: 4, x: 21, y: 23, length: 54, angle: 90, isDecoy: true },
  { id: 5, x: 5, y: 77, length: 14.5, angle: 0, isDecoy: true },

  // E — actual letter
  { id: 6, x: 25.7, y: 23, length: 54, angle: 90, isDecoy: false },
  { id: 7, x: 25.7, y: 23, length: 14.5, angle: 0, isDecoy: false },
  { id: 8, x: 25.7, y: 50, length: 14.5, angle: 0, isDecoy: false },
  { id: 9, x: 25.7, y: 77, length: 14.5, angle: 0, isDecoy: false },

  // Distracting fragment between E and N
  { id: 10, x: 42.8, y: 23, length: 54, angle: 90, isDecoy: true },

  // N — actual letter
  { id: 11, x: 46.7, y: 23, length: 54, angle: 90, isDecoy: false },
  { id: 12, x: 64.9, y: 23, length: 54, angle: 90, isDecoy: false },
  { id: 13, x: 46.7, y: 23, length: 29, angle: 51, isDecoy: false },

  // N — distracting fragments
  { id: 14, x: 48.1, y: 23, length: 14.5, angle: 0, isDecoy: true },
  { id: 15, x: 48.1, y: 77, length: 14.5, angle: 0, isDecoy: true },
];

const operatorDialogue = [
  "Oh, come on. I thought we agreed that if you needed something, you wouldn't call me...",
  "Fine. Fine. Let me look at it. What's the problem again?",
  "Fifteen fragments, remove six, but somehow leave ten? Hm.",
  "You're thinking about the number fifteen, aren't you? Don't. Think about what the remaining fragments could actually represent.",
  "Sometimes the answer isn't a number. It's what the pieces are spelling out.",
  "There. That's your hint. Now please let me get back to doing absolutely nothing.",
];

export default function LegacyCode({ onComplete }: LegacyCodeProps) {
  const [selectedFragments, setSelectedFragments] = useState<number[]>([]);
  const [feedback, setFeedback] = useState("");
  const [completed, setCompleted] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const [showHint, setShowHint] = useState(false);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  // Check saved progress when the component first loads.
  useEffect(() => {
    const savedCompletion =
      localStorage.getItem(STORAGE_KEY) === "true";

    if (savedCompletion) {
      setCompleted(true);
      onComplete?.();
    }

    setIsInitialized(true);
  }, [onComplete]);

  const toggleFragment = (id: number) => {
    if (completed) return;

    setSelectedFragments((current) => {
      if (current.includes(id)) {
        return current.filter((fragmentId) => fragmentId !== id);
      }

      if (current.length >= 6) {
        setFeedback("You can only remove six fragments.");
        return current;
      }

      return [...current, id];
    });

    setFeedback("");
  };

    const checkSolution = () => {
        if (selectedFragments.length !== 6) {
            setFeedback("Select exactly six fragments before submitting.");
            return;
        }

        const removedAllDecoys = fragments
            .filter((fragment) => fragment.isDecoy)
            .every((fragment) => selectedFragments.includes(fragment.id));

        if (removedAllDecoys) {
            // Save completion so the player won't need to solve it again.
            localStorage.setItem(STORAGE_KEY, "true");

            setCompleted(true);
            setFeedback("");
            onComplete?.();
        } else {
            setFeedback(
            "INVALID SEQUENCE. The remaining fragments do not form a valid code."
            );
        }
    };

  const resetSelection = () => {
    if (completed) return;

    setSelectedFragments([]);
    setFeedback("");
  };

  const openHint = () => {
    setDialogueIndex(0);
    setShowHint(true);
  };

  const advanceHint = () => {
    if (dialogueIndex < operatorDialogue.length - 1) {
      setDialogueIndex((current) => current + 1);
    } else {
      setShowHint(false);
    }
  };

  // Wait until local storage has been checked before showing the puzzle.
  if (!isInitialized) {
    return null;
  }

  return (
    <section className={styles.puzzle}>
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>
            CODE INTEGRITY // RECOVERY CHALLENGE
          </p>
          <h2>THE LEGACY SEQUENCE</h2>
          <p className={styles.introduction}>
            A fragment of the prototype's original programming has been
            recovered. The data appears to contain fifteen individual
            fragments, but something about the sequence doesn't add up.
          </p>
        </div>

        <div className={styles.challengeTag}>
          <span className={styles.liveDot} />
          CHALLENGE 01
        </div>
      </div>

      {!completed ? (
        <>
          <div className={styles.riddlePanel}>
            <span className={styles.riddleLabel}>
              RECOVERED DATA // RIDDLE
            </span>
            <p>
              Fifteen fragments of the original code remain. Remove six,
              but still leave <strong>TEN.</strong>
            </p>
            <span className={styles.riddleInstruction}>
              Select six fragments to remove from the sequence.
            </span>
          </div>

          <div className={styles.boardHeader}>
            <div>
              <p className={styles.eyebrow}>FRAGMENT RECONSTRUCTION</p>
              <h3>RECOVERED FRAGMENTS</h3>
            </div>

            <div className={styles.selectionCounter}>
              <strong>{selectedFragments.length}</strong>
              <span>/ 6 REMOVED</span>
            </div>
          </div>

          <div className={styles.fragmentBoard}>
            <div className={styles.boardGrid} />

            <div className={styles.boardCornerLabel}>
              DATA ARRAY // 0015
            </div>

            <div className={styles.boardCornerLabelRight}>
              SELECT FRAGMENTS
            </div>

            {fragments.map((fragment) => {
              const isSelected = selectedFragments.includes(fragment.id);

              return (
                <button
                  key={fragment.id}
                  type="button"
                  aria-label={`Fragment ${fragment.id}${
                    isSelected ? ", selected for removal" : ""
                  }`}
                  aria-pressed={isSelected}
                  disabled={completed}
                  className={`${styles.fragment} ${
                    isSelected ? styles.fragmentSelected : ""
                  }`}
                  style={{
                    left: `${fragment.x}%`,
                    top: `${fragment.y}%`,
                    width:
                      fragment.angle === 90
                        ? "7px"
                        : `${fragment.length}%`,
                    height:
                      fragment.angle === 90
                        ? `${fragment.length}%`
                        : "7px",
                    transform:
                      fragment.angle === 90
                        ? "none"
                        : `rotate(${fragment.angle}deg)`,
                  }}
                  onClick={() => toggleFragment(fragment.id)}
                >
                  <span />
                </button>
              );
            })}

            <div className={styles.boardFooter}>
              <span>15 FRAGMENTS DETECTED</span>
              <span>6 REMOVALS REQUIRED</span>
            </div>
          </div>

          <div className={styles.puzzleActions}>
            <div className={styles.actionLeft}>
              <button
                type="button"
                className={styles.hintButton}
                onClick={openHint}
              >
                <span>?</span> REQUEST HINT
              </button>

              <button
                type="button"
                className={styles.resetButton}
                onClick={resetSelection}
              >
                RESET SELECTION
              </button>
            </div>

            <button
              type="button"
              className={styles.submitButton}
              onClick={checkSolution}
              disabled={selectedFragments.length !== 6}
            >
              VERIFY SEQUENCE <span>→</span>
            </button>
          </div>

          {feedback && (
            <div
              className={styles.feedback}
              role="status"
              aria-live="polite"
            >
              <span>!</span>
              {feedback}
            </div>
          )}
        </>
      ) : (
        <div className={styles.successPanel}>
          <div className={styles.successIcon}>✓</div>
          <p className={styles.eyebrow}>CODE INTEGRITY RESTORED</p>
          <h3>SEQUENCE RECONSTRUCTED</h3>

          <div className={styles.successWord}>TEN</div>

          <p className={styles.successDescription}>
            Six corrupted fragments have been removed. The remaining nine
            fragments have successfully reconstructed the legacy sequence.
          </p>

          <div className={styles.successStatus}>
            <span className={styles.liveDot} />
            SUBSYSTEM REPAIRED
          </div>
        </div>
      )}

      {showHint && (
        <div className={styles.hintOverlay}>
          <div className={styles.hintCard}>
            <div className={styles.hintHeader}>
              <span className={styles.liveDot} />
              INCOMING SUPPORT TRANSMISSION
              <span className={styles.channel}>CHANNEL 07</span>
            </div>

            <div className={styles.operatorPortrait}>
              <span>⌁</span>
              <small>VOICE ONLY</small>
            </div>

            <div className={styles.hintDialogue}>
              <p className={styles.eyebrow}>UNKNOWN CALLER</p>
              <p key={dialogueIndex} className={styles.operatorText}>
                {operatorDialogue[dialogueIndex]}
              </p>
            </div>

            <div className={styles.hintFooter}>
              <span>
                MESSAGE {String(dialogueIndex + 1).padStart(2, "0")} /{" "}
                {String(operatorDialogue.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                className={styles.submitButton}
                onClick={advanceHint}
              >
                {dialogueIndex === operatorDialogue.length - 1
                  ? "END CALL"
                  : "CONTINUE"}{" "}
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
