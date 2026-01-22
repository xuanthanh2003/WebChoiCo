import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const BOARD_SIZE = 20;

/* ⚠️ DEMO ONLY */
const GEMINI_API_KEY = "AIzaSyCdU2TDUASiiKiEWXrzp3OZ3VjjuPaLdzY";
const GEMINI_ENDPOINT ="https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent";

const emptyBoard = () =>
  Array(BOARD_SIZE)
    .fill(null)
    .map(() => Array(BOARD_SIZE).fill(null));

/* ================= AI THINKING HELPERS ================= */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const countStones = (board) =>
  board.flat().filter(Boolean).length;

const aiThinkDelay = (board) => {
  const stones = countStones(board);
  const ratio = stones / (BOARD_SIZE * BOARD_SIZE);

  if (ratio < 0.15) return 600;   // đầu game
  if (ratio < 0.45) return 1200;  // giữa game
  if (ratio < 0.75) return 1800;  // căng não
  return 900;                     // cuối game
};

const XiangqiGame = () => {
  const [history, setHistory] = useState([emptyBoard()]);
  const [step, setStep] = useState(0);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [status, setStatus] = useState("Lượt của bạn (Đen)");

  const board = history[step];

  /* ================= PLAYER MOVE ================= */
  const placeStone = async (r, c) => {
    if (
    r === 0 ||
    c === 0 ||
    r === BOARD_SIZE - 1 ||
    c === BOARD_SIZE - 1
  )
    return;

    if (!isPlayerTurn || board[r][c]) return;

    const newBoard = board.map((row) => [...row]);
    newBoard[r][c] = "B";

    const newHistory = history.slice(0, step + 1);
    newHistory.push(newBoard);

    setHistory(newHistory);
    setStep(step + 1);
    setIsPlayerTurn(false);
    setStatus("AI đang suy nghĩ...");

    await aiMove(newBoard, newHistory, step + 1);
  };

  const isValidMove = (r, c, board) =>
  r > 0 &&
  c > 0 &&
  r < BOARD_SIZE - 1 &&
  c < BOARD_SIZE - 1 &&
  !board[r][c];


  /* ================= AI MOVE (PRO) ================= */
  const aiMove = async (currentBoard, hist, currentStep) => {
    let move = null;

    // ⏳ AI suy nghĩ thông minh
    const delay = aiThinkDelay(currentBoard);
    await sleep(delay);

    try {
      const prompt = `You are a Go AI playing WHITE.
          Return ONLY JSON:
          { "row": number, "col": number }

          Board:
          ${currentBoard
            .map((r) => r.map((c) => c || ".").join(" "))
            .join("\n")}
          `;

      const res = await fetch(
        `${GEMINI_ENDPOINT}?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const match = text.match(/\{[\s\S]*?\}/);
      if (match) move = JSON.parse(match[0]);
    } catch {}

    // fallback random
    if (!move ||!isValidMove(move.row, move.col, currentBoard)) {
      const empty = [];
      currentBoard.forEach((r, i) =>
  r.forEach((c, j) => {
    if (isValidMove(i, j, currentBoard)) {
      empty.push({ row: i, col: j });
    }
  })
);

      move = empty[Math.floor(Math.random() * empty.length)];
    }

    const newBoard = currentBoard.map((row) => [...row]);
    newBoard[move.row][move.col] = "W";

    hist.push(newBoard);
    setHistory(hist);
    setStep(currentStep + 1);
    setIsPlayerTurn(true);
    setStatus("Lượt của bạn (Đen)");
  };

  /* ================= CONTROLS ================= */
  const undo = () => step > 0 && setStep(step - 1);
  const redo = () =>
    step < history.length - 1 && setStep(step + 1);
  const newGame = () => {
    setHistory([emptyBoard()]);
    setStep(0);
    setIsPlayerTurn(true);
    setStatus("Lượt của bạn (Đen)");
  };

  /* ================= UI ================= */
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* MAIN WRAPPER */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "160px auto 180px",
          alignItems: "center",
          gap: 16,
          maxWidth: "100%",
          marginTop: -50,
        }}
      >
        {/* LEFT – STATUS */}
        <div 
          style={{
            textAlign: "right",
            fontWeight: "bold",
            fontSize: 17,
            whiteSpace: "nowrap",
          }}
        >
          {!isPlayerTurn && (
            <span className="spinner-border spinner-border-sm me-2" />
          )}
          {status}
        </div>

        {/* CENTER – BOARD */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* TÊN BÀN CỜ */}
          <div className="text-center mb-1" style={{ fontSize: 25, fontWeight: 600, letterSpacing: 1, marginTop: -30,}}>
            GAME CỜ VÂY
          </div>

          {/* BOARD */}
        <div
          style={{
            position: "relative",
            width: (BOARD_SIZE - 1) * 24 + 1,
            height: (BOARD_SIZE - 1) * 24 + 1 - 3,
            backgroundColor: "#d8a15d",
            backgroundImage: `
              linear-gradient(to right, #000 1px, transparent 1px),
              linear-gradient(to bottom, #000 1px, transparent 1px)
            `,
            backgroundSize: "24px 24px",
            border: "5px solid #000",
            boxSizing: "content-box",
          }}
        >
  {board.map((row, r) =>
    row.map((cell, c) => (
      <div
        key={`${r}-${c}`}
        onClick={() => placeStone(r, c)}
        style={{
          position: "absolute",
          left: c * 24 - 12,
          top: r * 24 - 12,
          width: 24,
          height: 24,
          cursor: isPlayerTurn ? "pointer" : "default",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {cell && (
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: cell === "B" ? "#000" : "#fff",
              border: cell === "W" ? "1px solid #000" : "none",
              boxShadow: "0 1px 2px rgba(0,0,0,0.4)",
            }}
          />
        )}
      </div>
    ))
  )}
</div>

        </div>
        {/* RIGHT – BUTTONS */}
        <div className="d-flex flex-column gap-2">
          <button
            className="btn btn-primary btn-sm"
            onClick={undo}
            disabled={step === 0}
          >
            ⬅ Undo
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={redo}
            disabled={step === history.length - 1}
          >
            Redo ➡
          </button>
          <button
            className="btn btn-danger btn-sm"
            onClick={newGame}
          >
            ♻ New Game
          </button>
        </div>
      </div>
    </div>
  );
}
export default XiangqiGame;
