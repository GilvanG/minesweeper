import React, { useState, useEffect, useCallback } from "react";
import { Flag, RotateCcw, Sparkles } from "lucide-react";
import { CellComponent } from "./cell";
import { Button } from "./button";
import { GameMessageBox } from "./game-message";
import type { Difficulty, GameState } from "../types/types-generic";
import { Instructions } from "./instructions";
import { DIFFICULTIES } from "../utils/difficulties-settings";
import { loadStats, saveStats } from "../utils/stats";
import { Stats } from "./stats";
import type { Cell } from "../types/cell";

export const Minesweeper: React.FC = () => {
  const [board, setBoard] = useState<Cell[][]>([]);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [gameState, setGameState] = useState<GameState>("generating");
  const [flagMode, setFlagMode] = useState(false);
  const [stats, setStats] = useState(() => loadStats());
  const [firstClick, setFirstClick] = useState(true);

  const config = DIFFICULTIES[difficulty];

  const initBoard = useCallback(() => {
    setGameState("generating");
    setFirstClick(true);

    setTimeout(() => {
      const newBoard: Cell[][] = Array(config.rows)
        .fill(null)
        .map(() =>
          Array(config.cols)
            .fill(null)
            .map(() => ({
              isMine: false,
              isRevealed: false,
              isFlagged: false,
              neighborMines: 0,
            }))
        );

      setBoard(newBoard);
      setGameState("ready");
    }, 800);
  }, [config]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (initBoard) initBoard();
    }, 0);
    return () => clearTimeout(t);
  }, [initBoard]);

  const revealCell = useCallback(
    (row: number, col: number, boardToUse?: Cell[][]) => {
      if (gameState !== "playing" && gameState !== "ready") return;

      // Se for o primeiro clique ele deve ser gerado uma zona segura no local do clique e sóp depois gerar o campo
      if (firstClick) {
        const newBoard = board.map((r) => r.map((c) => ({ ...c })));

        const safeZone = new Set<string>();
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const r = row + dr;
            const c = col + dc;
            if (r >= 0 && r < config.rows && c >= 0 && c < config.cols) {
              safeZone.add(`${r},${c}`);
            }
          }
        }

        // Inserção de bombas
        let minesPlaced = 0;
        while (minesPlaced < config.mines) {
          const mineRow = Math.floor(Math.random() * config.rows);
          const mineCol = Math.floor(Math.random() * config.cols);
          const key = `${mineRow},${mineCol}`;

          if (!newBoard[mineRow][mineCol].isMine && !safeZone.has(key)) {
            newBoard[mineRow][mineCol].isMine = true;
            minesPlaced++;
          }
        }

        // Calculando quantidade de bombas vizinhas
        for (let r = 0; r < config.rows; r++) {
          for (let c = 0; c < config.cols; c++) {
            if (!newBoard[r][c].isMine) {
              let count = 0;
              for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                  const newRow = r + dr;
                  const newCol = c + dc;
                  if (
                    newRow >= 0 &&
                    newRow < config.rows &&
                    newCol >= 0 &&
                    newCol < config.cols &&
                    newBoard[newRow][newCol].isMine
                  ) {
                    count++;
                  }
                }
              }
              newBoard[r][c].neighborMines = count;
            }
          }
        }

        setFirstClick(false);
        setGameState("playing");

        boardToUse = newBoard;
      }

      const currentBoard = boardToUse || board;
      const newBoard = currentBoard.map((r) => r.map((c) => ({ ...c })));
      const cell = newBoard[row][col];

      if (cell.isRevealed || cell.isFlagged) return;

      if (cell.isMine) {
        newBoard.forEach((r) =>
          r.forEach((c) => {
            if (c.isMine) c.isRevealed = true;
          })
        );
        setBoard(newBoard);
        setGameState("lost");
        const newStats = { ...stats, losses: stats.losses + 1 };
        setStats(newStats);
        saveStats(newStats);
        return;
      }

      const reveal = (r: number, c: number) => {
        if (
          r < 0 ||
          r >= config.rows ||
          c < 0 ||
          c >= config.cols ||
          newBoard[r][c].isRevealed ||
          newBoard[r][c].isFlagged
        )
          return;

        newBoard[r][c].isRevealed = true;

        //Se o local não tiver bombas vizinhas eles deve expandir até as celulas adjacentes a original que não possuam bombas
        if (newBoard[r][c].neighborMines === 0) {
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              reveal(r + dr, c + dc);
            }
          }
        }
      };

      reveal(row, col);

      setBoard(newBoard);

      // Verificando vitoria
      const nonMines = config.rows * config.cols - config.mines;
      const revealedNonMines = newBoard
        .flat()
        .filter((c) => c.isRevealed && !c.isMine).length;

      if (revealedNonMines === nonMines) {
        setGameState("won");
        const newStats = { ...stats, wins: stats.wins + 1 };
        setStats(newStats);
        saveStats(newStats);
      }
    },
    [board, gameState, config, stats, firstClick]
  );

  const toggleFlag = useCallback(
    (row: number, col: number) => {
      if (gameState !== "playing" && gameState !== "ready") return;

      const newBoard = board.map((r) => r.map((c) => ({ ...c })));
      const cell = newBoard[row][col];

      if (cell.isRevealed) return;

      cell.isFlagged = !cell.isFlagged;
      setBoard(newBoard);
    },
    [board, gameState]
  );

  const handleCellClick = (row: number, col: number) => {
    if (flagMode) {
      toggleFlag(row, col);
    } else {
      revealCell(row, col);
    }
  };

  const handleRightClick = (e: React.MouseEvent, row: number, col: number) => {
    e.preventDefault();
    toggleFlag(row, col);
  };

  const resetGame = () => {
    setFlagMode(false);
    initBoard();
  };

  const getCellSize = () => {
    if (typeof window === "undefined") return "h-8 w-8";
    const width = window.innerWidth;
    if (width < 640) {
      // mobile
      if (difficulty === "hard") return "h-5 w-5";
      if (difficulty === "medium") return "h-7 w-7";
      return "h-9 w-9";
    }
    // desktop
    if (difficulty === "hard") return "h-7 w-7";
    if (difficulty === "medium") return "h-9 w-9";
    return "h-12 w-12";
  };

  return (
    <div className="min-h-screen bg-[url(/alegria_windows_xp.jpg)] bg-cover  bg-linear-to-br from-slate-900 via-green-400 to-slate-900 p-4 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        {/* Header */}

        <div className="bg-linear-to-br from-indigo-700 to-emerald-600 rounded-t-2xl p-4 sm:p-6 shadow-2xl">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
            <h1 className="text-3xl sm:text-4xl font-bold text-white text-center">
              Campo Minado
            </h1>
            <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
          </div>

          <Stats {...stats} />

          <div className="flex flex-wrap justify-center gap-3 mb-4">
            <Button
              onClick={() => setDifficulty("easy")}
              isActive={difficulty === "easy"}
            >
              Fácil
            </Button>

            <Button
              onClick={() => setDifficulty("medium")}
              isActive={difficulty === "medium"}
            >
              Médio
            </Button>

            <Button
              onClick={() => setDifficulty("hard")}
              isActive={difficulty === "hard"}
            >
              Difícil
            </Button>
          </div>

          <div className="flex justify-center gap-3">
            <Button onClick={resetGame} layout="green">
              <RotateCcw className="w-5 h-5" />
              Novo Jogo
            </Button>
            <Button
              onClick={() => setFlagMode(!flagMode)}
              layout="red"
              isActive={flagMode}
            >
              <Flag className="w-5 h-5" />
              Bandeira
            </Button>
          </div>
        </div>

        {/* Game Board */}
        <div className="bg-linear-to-br from-slate-800 to-slate-900 rounded-b-2xl p-4 sm:p-6 flex justify-center shadow-2xl">
          <div
            className="inline-grid gap-1.5 bg-slate-700/50 p-3 rounded-xl backdrop-blur-sm"
            style={{
              gridTemplateColumns: `repeat(${config.cols}, minmax(0, 1fr))`,
            }}
          >
            {board.map((row, rowIndex) =>
              row.map((cell, colIndex) => (
                <div key={`${rowIndex}-${colIndex}`} className={getCellSize()}>
                  <CellComponent
                    cell={cell}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                    onRightClick={(e) =>
                      handleRightClick(e, rowIndex, colIndex)
                    }
                    isGenerating={gameState === "generating"}
                  />
                </div>
              ))
            )}
          </div>
        </div>

        <GameMessageBox gameState={gameState} />

        <Instructions />
      </div>
    </div>
  );
};

export default Minesweeper;
