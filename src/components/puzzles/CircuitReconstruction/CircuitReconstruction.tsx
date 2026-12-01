
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./CircuitReconstruction.module.css";

const STORAGE_KEY = "arc-power-regulation-completed";

type Direction = "north" | "east" | "south" | "west";

type TileKind =
  | "empty"
  | "blocked"
  | "straight"
  | "corner"
  | "tee"
  | "cross"
  | "source"
  | "processor";

type CircuitTile = {
  id: string;
  kind: TileKind;
  rotation: number;
};

const baseConnections: Record<TileKind, Direction[]> = {
  empty: [],
  blocked: [],
  straight: ["north", "south"],
  corner: ["north", "east"],
  tee: ["north", "east", "west"],
  cross: ["north", "east", "south", "west"],
  source: ["east"],
  processor: ["north"],
};

const directionOrder: Direction[] = [
  "north",
  "east",
  "south",
  "west",
];

const directionAngles: Record<Direction, number> = {
  north: 0,
  east: 90,
  south: 180,
  west: 270,
};

const opposite: Record<Direction, Direction> = {
  north: "south",
  east: "west",
  south: "north",
  west: "east",
};

const movement: Record<Direction, [number, number]> = {
  north: [-1, 0],
  east: [0, 1],
  south: [1, 0],
  west: [0, -1],
};

const initialBoard: CircuitTile[][] = [
  [
    { id: "0-0", kind: "empty", rotation: 0 },
    { id: "0-1", kind: "tee", rotation: 1 },
    { id: "0-2", kind: "empty", rotation: 0 },
    { id: "0-3", kind: "blocked", rotation: 0 },
    { id: "0-4", kind: "empty", rotation: 0 },
  ],
  [
    { id: "1-0", kind: "empty", rotation: 0 },
    { id: "1-1", kind: "empty", rotation: 0 },
    { id: "1-2", kind: "corner", rotation: 0 },
    { id: "1-3", kind: "straight", rotation: 2 },
    { id: "1-4", kind: "corner", rotation: 0 },
  ],
  [
    { id: "2-0", kind: "source", rotation: 0 },
    { id: "2-1", kind: "straight", rotation: 0 },
    { id: "2-2", kind: "corner", rotation: 0 },
    { id: "2-3", kind: "tee", rotation: 3 },
    { id: "2-4", kind: "processor", rotation: 0 },
  ],
  [
    { id: "3-0", kind: "empty", rotation: 0 },
    { id: "3-1", kind: "corner", rotation: 2 },
    { id: "3-2", kind: "blocked", rotation: 0 },
    { id: "3-3", kind: "straight", rotation: 1 },
    { id: "3-4", kind: "empty", rotation: 0 },
  ],
  [
    { id: "4-0", kind: "empty", rotation: 0 },
    { id: "4-1", kind: "empty", rotation: 0 },
    { id: "4-2", kind: "corner", rotation: 1 },
    { id: "4-3", kind: "empty", rotation: 0 },
    { id: "4-4", kind: "empty", rotation: 0 },
  ],
];

function rotateDirection(
  direction: Direction,
  rotation: number
): Direction {
  const currentIndex = directionOrder.indexOf(direction);
  return directionOrder[(currentIndex + rotation) % 4];
}

function getConnections(tile: CircuitTile): Direction[] {
  return baseConnections[tile.kind].map((direction) =>
    rotateDirection(direction, tile.rotation)
  );
}

function getPoweredTiles(board: CircuitTile[][]): Set<string> {
  const powered = new Set<string>();
  const queue: [number, number][] = [[2, 0]];

  powered.add("2-0");

  while (queue.length > 0) {
    const [row, column] = queue.shift()!;
    const currentTile = board[row][column];
    const currentConnections = getConnections(currentTile);

    for (const direction of currentConnections) {
      const [rowOffset, columnOffset] = movement[direction];
      const nextRow = row + rowOffset;
      const nextColumn = column + columnOffset;

      if (
        nextRow < 0 ||
        nextRow >= 5 ||
        nextColumn < 0 ||
        nextColumn >= 5
      ) {
        continue;
      }

      const nextTile = board[nextRow][nextColumn];

      if (
        nextTile.kind === "empty" ||
        nextTile.kind === "blocked"
      ) {
        continue;
      }

      if (powered.has(nextTile.id)) continue;

      const nextConnections = getConnections(nextTile);

      if (!nextConnections.includes(opposite[direction])) {
        continue;
      }

      powered.add(nextTile.id);

      if (nextTile.kind !== "processor") {
        queue.push([nextRow, nextColumn]);
      }
    }
  }

  return powered;
}

function PipeArtwork({
  tile,
  powered,
}: {
  tile: CircuitTile;
  powered: boolean;
}) {
  const arms = baseConnections[tile.kind];

  return (
    <svg
      className={`${styles.pipeSvg} ${powered ? styles.poweredPipe : ""}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <g transform={`rotate(${tile.rotation * 90} 50 50)`}>
        {arms.map((direction) => (
          <g
            key={direction}
            transform={`rotate(${directionAngles[direction]} 50 50)`}
          >
            <path
              d="M 50 50 L 50 10"
              fill="none"
              stroke="#07384d"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <path
              d="M 50 50 L 50 10"
              fill="none"
              stroke={powered ? "#32dfff" : "#278ba7"}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 50 50 L 50 10"
              fill="none"
              stroke={powered ? "#d5fcff" : "#48dffb"}
              strokeWidth="6"
              strokeLinecap="round"
              className={styles.pipeGlow}
            />
            <rect
              x="39"
              y="2"
              width="22"
              height="14"
              rx="3"
              fill="#a7d4e1"
              stroke="#e0fbff"
              strokeWidth="2"
            />
            <rect
              x="44"
              y="6"
              width="12"
              height="3"
              rx="1"
              fill="#f1fdff"
            />
          </g>
        ))}

        <circle
          cx="50"
          cy="50"
          r="12"
          fill={powered ? "#16b8d7" : "#0d617e"}
          stroke={powered ? "#c6faff" : "#65eaff"}
          strokeWidth="3"
        />
        <circle
          cx="50"
          cy="50"
          r="5"
          fill="#d7fbff"
          className={styles.junctionGlow}
        />
      </g>
    </svg>
  );
}

function TileArtwork({
  tile,
  powered,
}: {
  tile: CircuitTile;
  powered: boolean;
}) {
  if (tile.kind === "empty") return null;

  if (tile.kind === "blocked") {
    return (
      <div className={styles.blockedArtwork}>
        <span>×</span>
        <small>BLOCKED</small>
      </div>
    );
  }

  if (tile.kind === "source") {
    return (
      <div className={`${styles.endpoint} ${styles.sourceArtwork}`}>
        <span className={styles.endpointPort}>
          <i />
        </span>
        <span className={styles.endpointSymbol}>ϟ</span>
        <strong>POWER SOURCE</strong>
        <small>OUTPUT →</small>
      </div>
    );
  }

  if (tile.kind === "processor") {
    return (
      <div
        className={`${styles.endpoint} ${styles.processorArtwork} ${
          powered ? styles.corePowered : ""
        }`}
      >
        <span className={styles.endpointPort}>
          <i />
        </span>
        <span className={styles.endpointSymbol}>◈</span>
        <strong>CORE</strong>
        <small>{powered ? "POWER RECEIVED" : "AWAITING INPUT"}</small>
      </div>
    );
  }

  return <PipeArtwork tile={tile} powered={powered} />;
}

export default function CircuitReconstruction() {
  const router = useRouter();

  const [board, setBoard] = useState(() =>
    initialBoard.map((row) => row.map((tile) => ({ ...tile })))
  );

  const [rotationCount, setRotationCount] = useState(0);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);

  // Check whether this station was already completed.
  useEffect(() => {
    const savedCompletion =
      localStorage.getItem(STORAGE_KEY) === "true";

    setHasCompleted(savedCompletion);
    setProgressLoaded(true);
  }, []);

  const poweredTiles = useMemo(
    () => getPoweredTiles(board),
    [board]
  );

  const circuitConnected = poweredTiles.has("2-4");

  // Save completion as soon as the source reaches the core.
  useEffect(() => {
    if (!progressLoaded || !circuitConnected || hasCompleted) {
      return;
    }

    localStorage.setItem(STORAGE_KEY, "true");
    setHasCompleted(true);
  }, [circuitConnected, hasCompleted, progressLoaded]);

  const isComplete = hasCompleted || circuitConnected;
  const poweredCount = poweredTiles.size - 1;

  const rotateTile = (row: number, column: number) => {
    if (isComplete || !progressLoaded) return;

    const tile = board[row][column];

    if (
      !["straight", "corner", "tee", "cross"].includes(tile.kind)
    ) {
      return;
    }

    setBoard((currentBoard) =>
      currentBoard.map((currentRow, rowIndex) =>
        currentRow.map((currentTile, columnIndex) => {
          if (rowIndex !== row || columnIndex !== column) {
            return currentTile;
          }

          return {
            ...currentTile,
            rotation: (currentTile.rotation + 1) % 4,
          };
        })
      )
    );

    setRotationCount((count) => count + 1);
  };

  const resetBoard = () => {
    if (isComplete) return;

    setBoard(
      initialBoard.map((row) => row.map((tile) => ({ ...tile })))
    );

    setRotationCount(0);
  };

  const returnToTerminal = () => {
    router.push("/terminal");
  };

  return (
    <main className={styles.puzzle}>
      <div className={styles.backgroundGrid} />
      <div className={styles.ambientGlow} />

      <header className={styles.topHeader}>
        <div className={styles.titleBlock}>
          <p>A.R.C. // POWER REGULATION</p>
          <h1>CIRCUIT RECONSTRUCTION</h1>
          <span className={styles.headerSubtitle}>
            ROTATE COMPONENTS TO RESTORE THE PROTOTYPE'S POWER NETWORK
          </span>
        </div>

        <div className={styles.stationBadge}>
          STATION <strong>02</strong>
        </div>
      </header>

      <div className={styles.objectiveBar}>
        <span className={styles.objectiveIcon}>⌁</span>
        <div>
          <strong>MISSION OBJECTIVE</strong>
          <p>
            Connect the cyan power source to the purple central core.
            Rotate the circuit pieces to create one continuous route.
          </p>
        </div>
      </div>

      <div className={styles.mainLayout}>
        <section className={styles.boardPanel}>
          <div className={styles.panelHeading}>
            <div>
              <span className={styles.sectionLabel}>POWER NETWORK</span>
              <h2>MAIN CIRCUIT BOARD</h2>
            </div>

            <div
              className={`${styles.networkStatus} ${
                isComplete ? styles.networkComplete : ""
              }`}
            >
              <i />
              {isComplete ? "POWER RESTORED" : "NETWORK DISCONNECTED"}
            </div>
          </div>

          <div className={styles.boardArea}>
            <div className={styles.board}>
              {board.map((row, rowIndex) =>
                row.map((tile, columnIndex) => {
                  const isRotatable = [
                    "straight",
                    "corner",
                    "tee",
                    "cross",
                  ].includes(tile.kind);

                  const powered = poweredTiles.has(tile.id);

                  return (
                    <button
                      key={tile.id}
                      type="button"
                      className={[
                        styles.cell,
                        isRotatable ? styles.rotatable : "",
                        tile.kind === "blocked" ? styles.blockedCell : "",
                        tile.kind === "source" ? styles.sourceCell : "",
                        tile.kind === "processor"
                          ? styles.processorCell
                          : "",
                        powered ? styles.poweredCell : "",
                      ].join(" ")}
                      onClick={() => rotateTile(rowIndex, columnIndex)}
                      disabled={!isRotatable || isComplete || !progressLoaded}
                      aria-label={
                        isRotatable
                          ? `Rotate ${tile.kind} component at row ${rowIndex + 1}, column ${columnIndex + 1}`
                          : tile.kind
                      }
                    >
                      <TileArtwork tile={tile} powered={powered} />
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className={styles.boardFooter}>
            <span>GRID // 05 × 05</span>
            <span>POWERED COMPONENTS // {poweredCount}</span>
            <span>
              {isComplete ? "RECONSTRUCTION COMPLETE" : "MANUAL RECONSTRUCTION MODE"}
            </span>
          </div>
        </section>

        <aside className={styles.sidebar}>
          <section className={styles.sidePanel}>
            <div className={styles.sideHeading}>
              <span className={styles.sectionLabel}>OPERATION STATUS</span>
              <h2>NETWORK DIAGNOSTICS</h2>
            </div>

            <div className={styles.diagnosticRow}>
              <span>Power source</span>
              <strong className={styles.online}>
                <i /> ONLINE
              </strong>
            </div>

            <div className={styles.diagnosticRow}>
              <span>Central processor</span>
              <strong className={isComplete ? styles.online : styles.offline}>
                <i /> {isComplete ? "ONLINE" : "OFFLINE"}
              </strong>
            </div>

            <div className={styles.diagnosticRow}>
              <span>Power connection</span>
              <strong className={isComplete ? styles.online : styles.offline}>
                <i /> {isComplete ? "CONNECTED" : "DISCONNECTED"}
              </strong>
            </div>
          </section>

          <section className={styles.sidePanel}>
            <div className={styles.sideHeading}>
              <span className={styles.sectionLabel}>ROTATION COUNTER</span>
            </div>

            <div className={styles.counter}>
              <strong>{String(rotationCount).padStart(2, "0")}</strong>
              <span>COMPONENT ROTATIONS</span>
            </div>
          </section>

          <section className={styles.sidePanel}>
            <div className={styles.sideHeading}>
              <span className={styles.sectionLabel}>COMPONENT LEGEND</span>
            </div>

            <div className={styles.legend}>
              <div><span className={styles.legendStraight} />Straight connection</div>
              <div><span className={styles.legendCorner} />Corner connection</div>
              <div><span className={styles.legendTee} />Three-way junction</div>
              <div><span className={styles.legendCross} />Four-way junction</div>
              <div><span className={styles.legendBlocked}>×</span>Blocked connection</div>
              <div><span className={styles.legendPowered} />Powered connection</div>
            </div>
          </section>

          <section className={styles.instructionPanel}>
            <span className={styles.sectionLabel}>FIELD GUIDANCE</span>
            <p>
              Click a circuit component to rotate it clockwise. Connected
              components will illuminate as power reaches them.
            </p>
            <p>
              You do not need to connect every component. Find a continuous
              route from SOURCE to CORE.
            </p>
          </section>

          <button
            type="button"
            className={styles.resetButton}
            onClick={resetBoard}
            disabled={isComplete}
          >
            <span>↻</span> RESET CIRCUIT
          </button>

          <button
            type="button"
            className={styles.resetButton}
            onClick={returnToTerminal}
          >
            <span>←</span> RETURN TO TERMINAL
          </button>
        </aside>
      </div>

      {isComplete && (
        <div className={styles.successBanner}>
          <span>◈</span>
          <div>
            <strong>POWER NETWORK RESTORED</strong>
            <p>
              Continuous energy connection established. Central processor online.
              Station 02 completion has been saved.
            </p>
          </div>
        </div>
      )}

      <footer className={styles.bottomFooter}>
        <span>A.R.C. RESEARCH DIVISION</span>
        <span>STATION 02 // POWER REGULATION</span>
      </footer>
    </main>
  );
}
