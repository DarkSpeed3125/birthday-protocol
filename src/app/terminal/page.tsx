
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./terminal.module.css";

const INTRO_KEY = "arc-terminal-intro-seen";

const transmission = [
  {
    speaker: "UNKNOWN CALLER",
    text: "Hello? Can you hear me? ...If not, read the logs later. I'm too tired to speak up.",
  },
  {
    speaker: "UNKNOWN CALLER",
    text: "Oh, good. You're there. Welcome to the A.R.C. command terminal. Please ignore the alarms. They're very dramatic.",
  },
  {
    speaker: "UNKNOWN CALLER",
    text: "So, it seems a virus made its way into the system. Not sure how. I was on break.",
  },
  {
    speaker: "UNKNOWN CALLER",
    text: "Anyway, I'm not getting paid enough to deal with this. So, here's a birthday gift from me to you: I'm giving you this problem to deal with while I sleep.",
  },
  {
    speaker: "UNKNOWN CALLER",
    text: "There's four stations scattered throughout the facility. Each one controls a different part of the prototype's core programming.",
  },
  {
    speaker: "UNKNOWN CALLER",
    text: "You'll need to restore all four subsystems before we can activate the little guy in the containment chamber.",
  },
  {
    speaker: "UNKNOWN CALLER",
    text: "Good news: there's no particular order. Pick whichever station looks interesting. Or don't. I'm not your supervisor.",
  },
  {
    speaker: "UNKNOWN CALLER",
    text: "The terminal should guide you to each one. Fix all four, and the activation sequence will become available.",
  },
  {
    speaker: "UNKNOWN CALLER",
    text: "That's pretty much it. Happy birthday, by the way. Try not to blow anything up. I just got comfortable.",
  },
  {
    speaker: "UNKNOWN CALLER",
    text: "Operator out. ...Unless you need something. In which case, please don't.",
  },
];

const stations = [
  {
    id: "code",
    number: "01",
    name: "CODE INTEGRITY",
    subtitle: "Restore corrupted programming",
    description:
      "Recover the missing code sequence and repair the prototype's damaged core instructions.",
    icon: "</>",
    storageKey: "arc-code-integrity-completed",
    route: "/stations/code-integrity",
  },
  {
    id: "power",
    number: "02",
    name: "POWER REGULATION",
    subtitle: "Reconstruct the power network",
    description:
      "Restore the facility's power-routing system and reconnect the prototype's energy supply.",
    icon: "ϟ",
    storageKey: "arc-power-regulation-completed",
    route: "/stations/power-regulation",
  },
  {
    id: "memory",
    number: "03",
    name: "MEMORY SYSTEMS",
    subtitle: "Recover damaged memory files",
    description:
      "Reconstruct the prototype's fragmented memory architecture and recover its stored data.",
    icon: "▤",
    storageKey: "arc-memory-systems-completed",
    route: "/stations/memory-systems",
  },
  {
    id: "signal",
    number: "04",
    name: "COMMUNICATION",
    subtitle: "Restore communication protocols",
    description:
      "Recover the lost transmission protocol and re-establish communication with the prototype.",
    icon: "⌁",
    storageKey: "arc-signal-decryption-completed",
    route: "/stations/communication",
  },
];

export default function TerminalPage() {
  const router = useRouter();

  const [isInitialized, setIsInitialized] = useState(false);
  const [showTransmission, setShowTransmission] = useState(false);
  const [transmissionStarted, setTransmissionStarted] = useState(false);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const [restoredStations, setRestoredStations] = useState<string[]>([]);
  const [selectedStation, setSelectedStation] = useState<
    (typeof stations)[number] | null
  >(null);

  // Read the individual puzzle completion keys.
  useEffect(() => {
    const loadProgress = () => {
      const introSeen = localStorage.getItem(INTRO_KEY);

      const savedStations = stations
        .filter(
          (station) =>
            localStorage.getItem(station.storageKey) === "true"
        )
        .map((station) => station.id);

      setRestoredStations(savedStations);
      setShowTransmission(introSeen !== "true");
      setIsInitialized(true);
    };

    loadProgress();

    // Refresh progress when returning to the terminal.
    window.addEventListener("focus", loadProgress);
    window.addEventListener("pageshow", loadProgress);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        loadProgress();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("focus", loadProgress);
      window.removeEventListener("pageshow", loadProgress);
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);

  const restoredCount = restoredStations.length;
  const integrity = restoredCount * 25;
  const allRestored = restoredCount === stations.length;

  const isStationRestored = (id: string) =>
    restoredStations.includes(id);

  const advanceDialogue = () => {
    if (dialogueIndex < transmission.length - 1) {
      setDialogueIndex((current) => current + 1);
    } else {
      localStorage.setItem(INTRO_KEY, "true");
      setShowTransmission(false);
    }
  };

  const beginTransmission = () => {
    setTransmissionStarted(true);
  };

  const accessStation = () => {
    if (!selectedStation) return;

    router.push(selectedStation.route);
  };

  const beginActivation = () => {
    if (!allRestored) return;

    router.push("/activation");
  };

  return (
    <main className={styles.terminal}>
      <div className={styles.ambientGlow} />
      <div className={styles.gridOverlay} />
      <div className={styles.scanlines} />

      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>A</div>
          <div>
            <h1>A.R.C.</h1>
            <span>COMMAND TERMINAL</span>
          </div>
        </div>

        <div className={styles.headerInfo}>
          <div className={styles.connection}>
            <span className={styles.statusDot} />
            CONNECTION SECURE
          </div>
          <div className={styles.clock}>FACILITY TIME // 09:41:08</div>
        </div>
      </header>

      <section className={styles.dashboard}>
        <div className={styles.pageHeading}>
          <div>
            <p className={styles.eyebrow}>
              RESEARCH DIVISION // MAINFRAME
            </p>
            <h2>FACILITY OVERVIEW</h2>
            <p className={styles.headingDescription}>
              Welcome, authorized research candidate. Your assigned terminal
              is now online.
            </p>
          </div>

          <div className={styles.accessTag}>
            <span className={styles.statusDot} />
            TEMPORARY ACCESS // GRANTED
          </div>
        </div>

        <div className={styles.statusStrip}>
          <div className={styles.statusItem}>
            <span>PROTOTYPE</span>
            <strong className={allRestored ? "" : styles.danger}>
              {allRestored ? "READY" : "INACTIVE"}
            </strong>
          </div>

          <div className={styles.statusItem}>
            <span>CORE PROGRAMMING</span>
            <strong className={allRestored ? "" : styles.danger}>
              {allRestored ? "RESTORED" : "CORRUPTED"}
            </strong>
          </div>

          <div className={styles.statusItem}>
            <span>RECOVERY STATIONS</span>
            <strong>{restoredCount} / 4 RESTORED</strong>
          </div>

          <div className={styles.statusItem}>
            <span>SYSTEM INTEGRITY</span>
            <strong>{integrity}%</strong>
          </div>
        </div>

        <div className={styles.mainGrid}>
          <section className={styles.mapPanel}>
            <div className={styles.panelHeader}>
              <div>
                <p className={styles.eyebrow}>
                  A.R.C. FACILITY NETWORK
                </p>
                <h3>RESEARCH STATION MAP</h3>
              </div>
              <span className={styles.mapStatus}>LIVE SCHEMATIC</span>
            </div>

            <div className={styles.map}>
              <div className={styles.mapGrid} />

              <div className={styles.mapLines}>
                <span className={styles.lineVertical} />
                <span className={styles.lineHorizontal} />
                <span className={styles.lineDiagonalOne} />
                <span className={styles.lineDiagonalTwo} />
              </div>

              <div
                className={styles.mapCenter}
                style={
                  allRestored
                    ? {
                        borderColor: "#6de0a8",
                        boxShadow:
                          "0 0 18px rgba(109, 224, 168, 0.35), inset 0 0 18px rgba(109, 224, 168, 0.12)",
                      }
                    : undefined
                }
              >
                <div
                  className={styles.centerPulse}
                  style={
                    allRestored
                      ? { background: "#6de0a8" }
                      : undefined
                  }
                />
                <div
                  className={styles.chamberIcon}
                  style={
                    allRestored
                      ? {
                          color: "#6de0a8",
                          borderColor: "#6de0a8",
                          boxShadow: "0 0 16px rgba(109, 224, 168, 0.5)",
                        }
                      : undefined
                  }
                >
                  <span>◈</span>
                </div>
                <strong>CORE CHAMBER</strong>
                <small
                  style={
                    allRestored ? { color: "#6de0a8" } : undefined
                  }
                >
                  {allRestored ? "ACTIVATION READY" : "ACTIVATION LOCKED"}
                </small>
              </div>

              {stations.map((station, index) => {
                const restored = isStationRestored(station.id);

                return (
                  <button
                    key={station.id}
                    className={`${styles.stationNode} ${
                      styles[`station${index + 1}`]
                    } ${
                      selectedStation?.id === station.id
                        ? styles.selected
                        : ""
                    }`}
                    onClick={() => setSelectedStation(station)}
                  >
                    <span className={styles.nodeNumber}>
                      {station.number}
                    </span>
                    <span className={styles.nodeIcon}>
                      {station.icon}
                    </span>
                    <span className={styles.nodeName}>
                      {station.name}
                    </span>
                    <span
                      className={styles.nodeStatus}
                      style={{
                        color: restored ? "#6de0a8" : undefined,
                      }}
                    >
                      <i
                        style={{
                          background: restored ? "#6de0a8" : undefined,
                          boxShadow: restored
                            ? "0 0 8px #6de0a8"
                            : undefined,
                        }}
                      />
                      {restored ? "RESTORED" : "OFFLINE"}
                    </span>
                  </button>
                );
              })}

              <div className={styles.mapCoordinates}>
                SECTOR MAP // 04 NODES DETECTED
              </div>
            </div>

            <div className={styles.mapLegend}>
              <span>
                <i className={styles.legendOffline} /> Offline
              </span>
              <span>
                <i className={styles.legendOnline} /> Restored
              </span>
              <span>
                <i className={styles.legendLocked} /> Locked
              </span>
            </div>
          </section>

          <aside className={styles.sidePanel}>
            <section className={styles.integrityPanel}>
              <div className={styles.panelHeader}>
                <div>
                  <p className={styles.eyebrow}>RECOVERY PROGRESS</p>
                  <h3>SYSTEM INTEGRITY</h3>
                </div>
                <span className={styles.integrityValue}>
                  {integrity}%
                </span>
              </div>

              <div className={styles.progressTrack}>
                <div
                  className={styles.progressFill}
                  style={{
                    width: `${integrity}%`,
                    transition: "width 0.5s ease",
                  }}
                />
              </div>

              <p className={styles.mutedText}>
                {allRestored
                  ? "All subsystems restored. Prototype activation is now available."
                  : "Restore all four subsystems to unlock prototype activation."}
              </p>

              <div className={styles.progressSteps}>
                {stations.map((station) => {
                  const restored = isStationRestored(station.id);

                  return (
                    <div key={station.id}>
                      <span>{station.number}</span>
                      <i
                        style={{
                          background: restored ? "#6de0a8" : undefined,
                          boxShadow: restored
                            ? "0 0 8px #6de0a8"
                            : undefined,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </section>

            <section className={styles.objectivePanel}>
              <p className={styles.eyebrow}>CURRENT OBJECTIVE</p>
              <h3>
                {allRestored
                  ? "PREPARE FOR ACTIVATION"
                  : "RESTORE THE PROTOTYPE"}
              </h3>
              <p>
                {allRestored
                  ? "All four critical subsystems have been recovered. The prototype is ready for its activation sequence."
                  : "Four critical subsystems have been compromised. Visit each recovery station and complete its repair sequence."}
              </p>
              <div className={styles.objectiveFooter}>
                <span
                  className={styles.warningDot}
                  style={
                    allRestored
                      ? {
                          background: "#6de0a8",
                          boxShadow: "0 0 8px #6de0a8",
                        }
                      : undefined
                  }
                />
                {allRestored
                  ? "ALL SYSTEMS RESTORED"
                  : "AWAITING RECOVERY"}
              </div>
            </section>

            <section
              className={styles.activationPanel}
              style={
                allRestored
                  ? {
                      borderColor: "rgba(109, 224, 168, 0.6)",
                      boxShadow: "0 0 18px rgba(109, 224, 168, 0.12)",
                    }
                  : undefined
              }
            >
              <div
                className={styles.activationIcon}
                style={
                  allRestored ? { color: "#6de0a8" } : undefined
                }
              >
                ◈
              </div>
              <div>
                <p className={styles.eyebrow}>FINAL PROCEDURE</p>
                <h3>PROTOTYPE ACTIVATION</h3>
                <p>
                  {allRestored
                    ? "All four subsystems restored. Activation sequence available."
                    : "Requires all four subsystems restored."}
                </p>
              </div>

              <button
                disabled={!allRestored}
                className={styles.lockedButton}
                onClick={beginActivation}
                style={
                  allRestored
                    ? {
                        borderColor: "#6de0a8",
                        color: "#6de0a8",
                        cursor: "pointer",
                        boxShadow: "0 0 14px rgba(109, 224, 168, 0.2)",
                      }
                    : undefined
                }
              >
                <span>▣</span>{" "}
                {allRestored ? "INITIATE ACTIVATION" : "ACCESS LOCKED"}
              </button>
            </section>
          </aside>
        </div>

        <section className={styles.stationDetails}>
          {selectedStation ? (
            <>
              <div className={styles.stationDetailIcon}>
                {selectedStation.icon}
              </div>

              <div className={styles.stationDetailText}>
                <p className={styles.eyebrow}>
                  STATION {selectedStation.number} // SUBSYSTEM ACCESS
                </p>
                <h3>{selectedStation.name}</h3>
                <p>{selectedStation.description}</p>
              </div>

              <div className={styles.stationDetailAction}>
                <span
                  className={styles.offlineLabel}
                  style={{
                    color: isStationRestored(selectedStation.id)
                      ? "#6de0a8"
                      : undefined,
                  }}
                >
                  <i
                    style={{
                      background: isStationRestored(selectedStation.id)
                        ? "#6de0a8"
                        : undefined,
                    }}
                  />
                  {isStationRestored(selectedStation.id)
                    ? "SUBSYSTEM RESTORED"
                    : "CONNECTION OFFLINE"}
                </span>

                <button
                  className={styles.accessButton}
                  onClick={accessStation}
                  disabled={isStationRestored(selectedStation.id)}
                >
                  {isStationRestored(selectedStation.id)
                    ? "REPAIR COMPLETE"
                    : "ACCESS STATION"}{" "}
                  <span>→</span>
                </button>
              </div>
            </>
          ) : (
            <div className={styles.stationPrompt}>
              <span className={styles.promptIcon}>⌖</span>
              <div>
                <p className={styles.eyebrow}>STATION DIRECTORY</p>
                <h3>SELECT A RECOVERY STATION</h3>
                <p>
                  Select any of the four stations on the map to view its
                  subsystem details and access point.
                </p>
              </div>
            </div>
          )}
        </section>
      </section>

      <footer className={styles.footer}>
        <span>A.R.C. RESEARCH DIVISION</span>
        <span>SECURE CONNECTION // ENCRYPTED</span>
        <span>EST. 2049</span>
      </footer>

      {isInitialized && showTransmission && (
        <div className={styles.transmissionOverlay}>
          {!transmissionStarted ? (
            <div className={styles.incomingCard}>
              <div className={styles.incomingIcon}>
                <span>⌁</span>
              </div>
              <p className={styles.eyebrow}>INCOMING TRANSMISSION</p>
              <h2>UNKNOWN CALLER</h2>
              <p className={styles.incomingDescription}>
                An unidentified source is attempting to establish a connection
                with your terminal.
              </p>
              <div className={styles.signalBars}>
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <button
                className={styles.transmissionButton}
                onClick={beginTransmission}
              >
                ACCEPT TRANSMISSION <span>→</span>
              </button>
              <span className={styles.encryptionLabel}>
                SOURCE IDENTITY // UNAVAILABLE
              </span>
            </div>
          ) : (
            <div className={styles.dialogueCard}>
              <div className={styles.dialogueTop}>
                <span className={styles.liveDot} />
                LIVE TRANSMISSION
                <span className={styles.dialogueFrequency}>CHANNEL 07</span>
              </div>

              <div className={styles.callerPortrait}>
                <div className={styles.portraitSignal}>⌁</div>
                <span>VOICE ONLY</span>
              </div>

              <div className={styles.dialogueContent}>
                <p className={styles.eyebrow}>
                  {transmission[dialogueIndex].speaker}
                </p>
                <p className={styles.dialogueText}>
                  {transmission[dialogueIndex].text}
                </p>
              </div>

              <div className={styles.dialogueFooter}>
                <span>
                  MESSAGE {String(dialogueIndex + 1).padStart(2, "0")} /{" "}
                  {String(transmission.length).padStart(2, "0")}
                </span>
                <button
                  className={styles.transmissionButton}
                  onClick={advanceDialogue}
                >
                  {dialogueIndex === transmission.length - 1
                    ? "CLOSE TRANSMISSION"
                    : "CONTINUE"}{" "}
                  <span>→</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
