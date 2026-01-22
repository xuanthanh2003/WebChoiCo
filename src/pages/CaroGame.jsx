import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// ================== CONFIG ==================
// CHỈ DÙNG DEMO / HỌC TẬP – KHÔNG ĐỂ API KEY Ở FRONTEND THỰC TẾ
const GEMINI_API_KEY = "AIzaSyCdU2TDUASiiKiEWXrzp3OZ3VjjuPaLdzY";
const GEMINI_ENDPOINT ="https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent";


const BOARD_SIZE = 8;

// ================== HELPERS ==================
const createEmptyBoard = () =>
  Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => null)
  );

const checkWinner = (board, row, col, player) => {
  const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (const [dx, dy] of dirs) {
    let cells = [[row, col]];

    let r = row + dx;
    let c = col + dy;
    while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
      cells.push([r, c]);
      r += dx;
      c += dy;
    }

    r = row - dx;
    c = col - dy;
    while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
      cells.unshift([r, c]);
      r -= dx;
      c -= dy;
    }

    if (cells.length >= 5) {
      return {
        from: cells[0],
        to: cells[cells.length - 1],
      };
    }
  }
  return null;
};

// ================== COMPONENT ==================
export default function Contacts() {
  const [history, setHistory] = useState([createEmptyBoard()]);
  const [step, setStep] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [status, setStatus] = useState("Lượt của bạn (X)");
  const [isThinking, setIsThinking] = useState(false);
  const [winLine, setWinLine] = useState(null);

  const board = history[step];

  // ================== PLAYER MOVE ==================
  const handleClick = (row, col) => {
    if (board[row][col] || currentPlayer !== "X" || isThinking) return;

    const newBoard = board.map((r) => r.slice());
    newBoard[row][col] = "X";

    const newHistory = history.slice(0, step + 1);
    newHistory.push(newBoard);
    setHistory(newHistory);
    setStep(step + 1);

    const result = checkWinner(newBoard, row, col, "X");
    if (result) {
      setWinLine(result);
      setStatus("🎉 Bạn đã thắng!");
      setCurrentPlayer(null);
      return;
    }

    setCurrentPlayer("O");
    setStatus("AI đang suy nghĩ...");
    setIsThinking(true);
  };

  // ================== AI MOVE ==================
  useEffect(() => {
    if (currentPlayer === "O") aiMove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPlayer]);

  const aiMove = async () => {
    try {
      const prompt = `Bạn là AI chơi cờ caro ${BOARD_SIZE}x${BOARD_SIZE}. Người=X, AI=O. Bàn cờ (null là trống):\n${JSON.stringify(board)}\nTrả lời duy nhất JSON: {"row":number,"col":number}`;

      const res = await fetch(`${GEMINI_ENDPOINT}?key=${GEMINI_API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      });

      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

      let move;
      try {
        move = JSON.parse(text);
      } catch {
        const empty = [];
        board.forEach((r, i) =>
          r.forEach((c, j) => !c && empty.push([i, j]))
        );
        const [r, c] = empty[Math.floor(Math.random() * empty.length)];
        move = { row: r, col: c };
      }

      const { row, col } = move;
      if (!board[row] || board[row][col]) throw new Error("Nước đi không hợp lệ");

      const newBoard = board.map((r) => r.slice());
      newBoard[row][col] = "O";

      const newHistory = history.slice(0, step + 1);
      newHistory.push(newBoard);
      setHistory(newHistory);
      setStep(step + 1);

      const result = checkWinner(newBoard, row, col, "O");
      if (result) {
        setWinLine(result);
        setStatus("🤖 AI thắng!");
        setCurrentPlayer(null);
      } else {
        setCurrentPlayer("X");
        setStatus("Lượt của bạn (X)");
      }
    } catch (e) {
      console.error(e);
      setStatus("AI lỗi, bạn đi tiếp");
      setCurrentPlayer("X");
    } finally {
      setIsThinking(false);
    }
  };

  // ================== CONTROLS ==================
  const resetGame = () => {
    setHistory([createEmptyBoard()]);
    setStep(0);
    setCurrentPlayer("X");
    setStatus("Lượt của bạn (X)");
    setWinLine(null);
  };

  const undo = () => {
    if (step > 0) setStep(step - 1);
  };

  const redo = () => {
    if (step < history.length - 1) setStep(step + 1);
  };

  // ================== UI ==================
  return (
    <div className="container-fluid" style={{ width: "32vw", minHeight: "30vh" }}>
      <div className="text-center">
        <h2>🎮 Cờ Caro Người vs AI</h2>
        <p className="fw-bold">{status}</p>

        <div
          className="mx-auto position-relative"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`,
            maxWidth: "90vw",
            border: "1px solid #333",
          }}
        >
          {winLine && (
            <svg
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              viewBox={`0 0 ${BOARD_SIZE} ${BOARD_SIZE}`}
              preserveAspectRatio="none"
            >
              <line
                x1={winLine.from[1] + 0.5}
                y1={winLine.from[0] + 0.5}
                x2={winLine.to[1] + 0.5}
                y2={winLine.to[0] + 0.5}
                stroke="black"
                strokeWidth="0.050"
                strokeLinecap="round"
              />
            </svg>
          )}

          {board.map((row, i) =>
            row.map((cell, j) => (
              <div
                key={`${i}-${j}`}
                onClick={() => handleClick(i, j)}
                className="d-flex align-items-center justify-content-center"
                style={{
                  aspectRatio: "1 / 1",
                  border: "1px solid #999",
                  fontSize: "clamp(10px,2vw,18px)",
                  cursor: "pointer",
                  userSelect: "none",
                }}
              >
                <span
                  style={{
                    color: cell === "X" ? "red" : cell === "O" ? "deepskyblue" : "inherit",
                    fontWeight: "bold",
                  }}
                >
                  {cell}
                </span>
              </div>
            ))
          )}
        </div>

        <div className="d-flex justify-content-center gap-2 mt-3 flex-wrap">
          <button className="btn btn-secondary" disabled={step === 0} onClick={undo}>
            ⬅ Bước trước
          </button>
          <button
            className="btn btn-secondary"
            disabled={step === history.length - 1}
            onClick={redo}
          >
            ➡ Bước sau
          </button>
          <button className="btn btn-primary" onClick={resetGame}>
            🔄 Chơi lại
          </button>
        </div>
      </div>
    </div>
  );
}
