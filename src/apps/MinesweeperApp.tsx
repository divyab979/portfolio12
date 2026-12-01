import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useSound } from '../context/SoundContext';

interface Cell {
  x: number;
  y: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

const ROWS = 9;
const COLS = 9;
const MINES_COUNT = 10;

export const MinesweeperApp: React.FC<{ windowId: string }> = () => {
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [gameWon, setGameWon] = useState<boolean>(false);
  const [flagsLeft, setFlagsLeft] = useState<number>(MINES_COUNT);
  const [timer, setTimer] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const sound = useSound();

  const initializeBoard = () => {
    let board: Cell[][] = [];
    for (let r = 0; r < ROWS; r++) {
      let row: Cell[] = [];
      for (let c = 0; c < COLS; c++) {
        row.push({
          x: r,
          y: c,
          isMine: false,
          isRevealed: false,
          isFlagged: false,
          neighborMines: 0,
        });
      }
      board.push(row);
    }

    // Place Mines
    let minesPlaced = 0;
    while (minesPlaced < MINES_COUNT) {
      const r = Math.floor(Math.random() * ROWS);
      const c = Math.floor(Math.random() * COLS);
      if (!board[r][c].isMine) {
        board[r][c].isMine = true;
        minesPlaced++;
      }
    }

    // Calculate Neighbor Mines
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!board[r][c].isMine) {
          let count = 0;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              const nr = r + dr;
              const nc = c + dc;
              if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && board[nr][nc].isMine) {
                count++;
              }
            }
          }
          board[r][c].neighborMines = count;
        }
      }
    }

    setGrid(board);
    setGameOver(false);
    setGameWon(false);
    setFlagsLeft(MINES_COUNT);
    setTimer(0);
    setIsTimerRunning(false);
  };

  useEffect(() => {
    initializeBoard();
  }, []);

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && !gameOver && !gameWon) {
      interval = setInterval(() => setTimer((t) => t + 1), 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, gameOver, gameWon]);

  const revealCell = (r: number, c: number) => {
    if (gameOver || gameWon || grid[r][c].isRevealed || grid[r][c].isFlagged) return;

    sound.playClick();
    if (!isTimerRunning) setIsTimerRunning(true);

    const newGrid = grid.map((row) => row.map((cell) => ({ ...cell })));

    if (newGrid[r][c].isMine) {
      // Hit a mine! Game Over
      sound.playError();
      newGrid[r][c].isRevealed = true;
      // Reveal all mines
      for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
          if (newGrid[i][j].isMine) newGrid[i][j].isRevealed = true;
        }
      }
      setGrid(newGrid);
      setGameOver(true);
      return;
    }

    // Flood fill algorithm for 0 neighbors
    const revealEmpty = (rowIdx: number, colIdx: number) => {
      if (
        rowIdx < 0 ||
        rowIdx >= ROWS ||
        colIdx < 0 ||
        colIdx >= COLS ||
        newGrid[rowIdx][colIdx].isRevealed ||
        newGrid[rowIdx][colIdx].isFlagged
      ) {
        return;
      }

      newGrid[rowIdx][colIdx].isRevealed = true;

      if (newGrid[rowIdx][colIdx].neighborMines === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            revealEmpty(rowIdx + dr, colIdx + dc);
          }
        }
      }
    };

    revealEmpty(r, c);
    setGrid(newGrid);

    // Check Win Condition
    let unrevealedNonMines = 0;
    for (let i = 0; i < ROWS; i++) {
      for (let j = 0; j < COLS; j++) {
        if (!newGrid[i][j].isMine && !newGrid[i][j].isRevealed) {
          unrevealedNonMines++;
        }
      }
    }

    if (unrevealedNonMines === 0) {
      sound.playGameCollect();
      confetti({ particleCount: 50, spread: 60 });
      setGameWon(true);
    }
  };

  const handleContextMenu = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (gameOver || gameWon || grid[r][c].isRevealed) return;

    sound.playClick();
    if (!isTimerRunning) setIsTimerRunning(true);

    const newGrid = grid.map((row) => row.map((cell) => ({ ...cell })));
    const currentFlagged = newGrid[r][c].isFlagged;

    if (!currentFlagged && flagsLeft <= 0) return;

    newGrid[r][c].isFlagged = !currentFlagged;
    setFlagsLeft((prev) => (currentFlagged ? prev + 1 : prev - 1));
    setGrid(newGrid);
  };

  const getNumberColor = (num: number) => {
    const colors = ['', 'text-blue-700', 'text-green-700', 'text-red-700', 'text-purple-900', 'text-amber-800', 'text-teal-700', 'text-black', 'text-gray-600'];
    return colors[num] || 'text-black';
  };

  return (
    <div className="flex flex-col items-center justify-center h-full bg-[#c0c0c0] font-sans select-none p-3">
      <div className="win-border-outset p-3 bg-[#c0c0c0] flex flex-col space-y-3">
        {/* Top Mines Counter, Smiley Face & Timer */}
        <div className="win-border-inset p-2 bg-[#c0c0c0] flex items-center justify-between">
          <div className="bg-black text-red-600 font-mono text-xl px-2 py-0.5 border border-gray-600 font-bold tracking-widest">
            {String(flagsLeft).padStart(3, '0')}
          </div>

          <button
            onClick={initializeBoard}
            className="win-border-outset px-3 py-1 font-bold text-xl active:translate-y-[1px]"
            title="Reset Game"
          >
            {gameOver ? '😵' : gameWon ? '😎' : '🙂'}
          </button>

          <div className="bg-black text-red-600 font-mono text-xl px-2 py-0.5 border border-gray-600 font-bold tracking-widest">
            {String(Math.min(999, timer)).padStart(3, '0')}
          </div>
        </div>

        {/* Minesweeper Grid */}
        <div className="win-border-inset p-1 bg-[#808080] grid grid-cols-9 gap-[1px]">
          {grid.map((row, r) =>
            row.map((cell, c) => (
              <button
                key={`${r}-${c}`}
                onClick={() => revealCell(r, c)}
                onContextMenu={(e) => handleContextMenu(e, r, c)}
                className={`w-7 h-7 flex items-center justify-center font-bold text-sm focus:outline-none ${
                  cell.isRevealed
                    ? 'bg-[#c0c0c0] border border-gray-400'
                    : 'win-border-outset bg-[#c0c0c0] active:border-inset'
                }`}
              >
                {cell.isRevealed ? (
                  cell.isMine ? (
                    '💣'
                  ) : cell.neighborMines > 0 ? (
                    <span className={getNumberColor(cell.neighborMines)}>{cell.neighborMines}</span>
                  ) : (
                    ''
                  )
                ) : cell.isFlagged ? (
                  '🚩'
                ) : (
                  ''
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
