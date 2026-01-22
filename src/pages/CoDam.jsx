import React, { useState, useEffect } from "react";

/* 🔑 GEMINI */
const GEMINI_API_KEY = "AIzaSyCdU2TDUASiiKiEWXrzp3OZ3VjjuPaLdzY";
const GEMINI_ENDPOINT ="https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent";

const BOARD_SIZE = 8;

const createInitialBoard = () => {
  const board = Array.from({ length: BOARD_SIZE }, () =>
    Array(BOARD_SIZE).fill(null)
  );

  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 8; c++)
      if ((r + c) % 2 === 1) board[r][c] = "W";

  for (let r = 5; r < 8; r++)
    for (let c = 0; c < 8; c++)
      if ((r + c) % 2 === 1) board[r][c] = "B";

  return board;
};

/* -----------------------------
   KING SUPPORT
------------------------------*/

const isKing = (p) => p === "BK" || p === "WK";

const sameColor = (a, b) => {
  if (!a || !b) return false;
  return a[0] === b[0];
};

/* -----------------------------
   KIỂM TRA NƯỚC ĐI
------------------------------*/

const isValidMove = (board, from, to, piece, turn) => {
  if (!from || !to || !piece) return false;
  if (board[to.row][to.col] !== null) return false;
  if ((to.row + to.col) % 2 === 0) return false;

  if (!isKing(piece) && piece !== turn) return false;

  const dr = to.row - from.row;
  const dc = to.col - from.col;

  const absR = Math.abs(dr);
  const absC = Math.abs(dc);

  const dir = piece[0] === "B" ? -1 : 1;
  const movingForward = dr === dir;

  if (absR === 1 && absC === 1) {
    if (isKing(piece) || movingForward) return true;
  }

  if (absR === 2 && absC === 2) {
    const mr = (from.row + to.row) / 2;
    const mc = (from.col + to.col) / 2;
    const middle = board[mr][mc];

    if (!middle || sameColor(middle, piece)) return false;
    if (isKing(piece)) return true;
    return dr === 2 * dir;
  }

  return false;
};

/* -----------------------------
   KIỂM TRA ĂN TIẾP
------------------------------*/

const hasMoreCapture = (board, row, col, piece) => {
  const dirs = isKing(piece)
    ? [
        [2, 2],
        [2, -2],
        [-2, 2],
        [-2, -2],
      ]
    : piece[0] === "B"
    ? [
        [-2, 2],
        [-2, -2],
      ]
    : [
        [2, 2],
        [2, -2],
      ];

  for (const [dr, dc] of dirs) {
    const nr = row + dr;
    const nc = col + dc;
    if (nr < 0 || nr >= 8 || nc < 0 || nc >= 8) continue;
    if (board[nr][nc] !== null) continue;

    const mr = (row + nr) / 2;
    const mc = (col + nc) / 2;
    const mid = board[mr][mc];

    if (mid && !sameColor(mid, piece)) return true;
  }
  return false;
};

/* -----------------------------
   MOVE + GAME OVER
------------------------------*/

const getAllValidMoves = (board, color) => {
  const moves = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece || piece[0] !== color) continue;

      const dirs = isKing(piece)
        ? [
            [1, 1],
            [1, -1],
            [-1, 1],
            [-1, -1],
          ]
        : color === "W"
        ? [
            [1, 1],
            [1, -1],
          ]
        : [
            [-1, 1],
            [-1, -1],
          ];

      dirs.forEach(([dr, dc]) => {
        const nr = r + dr;
        const nc = c + dc;
        if (
          nr >= 0 &&
          nr < 8 &&
          nc >= 0 &&
          nc < 8 &&
          board[nr][nc] === null
        ) {
          moves.push({
            from: { row: r, col: c },
            to: { row: nr, col: nc },
          });
        }
      });
    }
  return moves;
};

const countPieces = (board, color) => {
  let count = 0;
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++)
      if (board[r][c] && board[r][c][0] === color) count++;
  return count;
};

const hasAnyMove = (board, color) => getAllValidMoves(board, color).length > 0;

/* -----------------------------
   COMPONENT
------------------------------*/

const Codam = () => {
  const [board, setBoard] = useState(createInitialBoard());
  const [turn, setTurn] = useState("B");
  const [selected, setSelected] = useState(null);
  const [thinking, setThinking] = useState(false);
  const [gameOver, setGameOver] = useState(null);


  const newGame = () => {
    setBoard(createInitialBoard());
    setTurn("B");
    setSelected(null);
    setGameOver(null);
  };

  const movePiece = (from, to) => {
    const newBoard = board.map((r) => [...r]);
    let piece = newBoard[from.row][from.col];

    const isCapture =
      Math.abs(to.row - from.row) === 2 &&
      Math.abs(to.col - from.col) === 2;

    if (isCapture) {
      const mr = (from.row + to.row) / 2;
      const mc = (from.col + to.col) / 2;
      newBoard[mr][mc] = null;
    }

    newBoard[to.row][to.col] = piece;
    newBoard[from.row][from.col] = null;

    if (piece === "B" && to.row === 0) piece = newBoard[to.row][to.col] = "BK";
    if (piece === "W" && to.row === 7) piece = newBoard[to.row][to.col] = "WK";

    setBoard(newBoard);

    // 🔁 tiếp tục ăn nếu còn
    if (isCapture && hasMoreCapture(newBoard, to.row, to.col, piece)) {
      setSelected({ row: to.row, col: to.col });
      return;
    }

    const black = countPieces(newBoard, "B");
    const white = countPieces(newBoard, "W");

    if (black === 0 || !hasAnyMove(newBoard, "B")) {
      setGameOver("W");
      return;
    }
    if (white === 0 || !hasAnyMove(newBoard, "W")) {
      setGameOver("B");
      return;
    }

    setSelected(null);
    setTurn(turn === "B" ? "W" : "B");
  };

  const handleCellClick = (row, col) => {
    if (thinking || turn !== "B" || gameOver) return;

    const piece = board[row][col];
    if (piece && piece[0] === "B") {
      setSelected({ row, col });
      return;
    }

    if (selected) {
      const pieceSel = board[selected.row][selected.col];
      if (isValidMove(board, selected, { row, col }, pieceSel, "B")) {
        movePiece(selected, { row, col });
      }
    }
  };

  const callGeminiAI = async () => {
    const moves = getAllValidMoves(board, "W");
    if (!moves.length) return;
    const randomMove = moves[Math.floor(Math.random() * moves.length)];
    movePiece(randomMove.from, randomMove.to);
  };

  useEffect(() => {
    if (turn === "W" && !gameOver) {
      setThinking(true);
      setTimeout(async () => {
        await callGeminiAI();
        setThinking(false);
      }, 700);
    }
  }, [turn, gameOver]);

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 20 }}>
      <h3 style={{ textAlign: "center" }}>
        {gameOver === "B" && "🎉 Bạn thắng! (Đen)"}
        {gameOver === "W" && "🤖 AI thắng! (Trắng)"}
        {!gameOver &&
          (thinking
            ? "🤖 AI (Trắng) đang suy nghĩ..."
            : turn === "B"
            ? "Lượt của bạn (Đen)"
            : "Lượt AI (Trắng)")}
      </h3>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(8, 50px)",
            gridTemplateRows: "repeat(8, 50px)",
            border: "5px solid #5a3f2b",
          }}
        >
          {board.map((row, r) =>
            row.map((cell, c) => (
              <div
                key={`${r}-${c}`}
                onClick={() => handleCellClick(r, c)}
                style={{
                  width: 50,
                  height: 50,
                  background: (r + c) % 2 ? "#6b4b2e" : "#e8cfa3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border:
                    selected?.row === r && selected?.col === c
                      ? "3px solid yellow"
                      : "1px solid #000",
                }}
              >
                {cell && (
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: cell[0] === "B" ? "#111" : "#fff",
                      border: "2px solid #000",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {isKing(cell) && "👑"}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 10,
          marginTop: 15,
        }}>
        <button className="btn btn-danger" onClick={newGame}>
          ♻ New Game
        </button>
      </div>
    </div>
  );
};

export default Codam;
