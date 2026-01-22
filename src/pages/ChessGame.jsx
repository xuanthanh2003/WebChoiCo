import React, { useState, useEffect, useCallback } from "react";
import { Chessboard } from "react-chessboard";
import { Chess } from "chess.js";

/* 🔑 GEMINI */
const GEMINI_API_KEY = "AIzaSyCdU2TDUASiiKiEWXrzp3OZ3VjjuPaLdzY";
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent";

const ChessGame = () => {
  const [history, setHistory] = useState([new Chess().fen()]);
  const [step, setStep] = useState(0);
  const [isBotThinking, setIsBotThinking] = useState(false);

  const game = new Chess(history[step]);
  const getGameResult = (game) => {
  if (!game.isGameOver()) return null;

  if (game.isCheckmate()) {
    return game.turn() === "w"
      ? "🏆 Quân Đen thắng!"
      : "🏆 Bạn (Trắng) thắng!";
  }

  if (game.isDraw()) {
    return "🤝 Hòa!";
  }

  return "Kết thúc ván cờ";
};


  /* ================= WHITE MOVE ================= */
  const onDrop = useCallback(
  (from, to) => {
    if (isBotThinking || game.isGameOver()) return false;
    const newGame = new Chess(game.fen());
    try {
      const move = newGame.move({
        from,
        to,
        promotion: "q",
      });

      if (!move) return false;

      const newHistory = history.slice(0, step + 1);
      setHistory([...newHistory, newGame.fen()]);
      setStep(newHistory.length);

      return true;
    } catch (err) {
      return false;
    }
  },
  [game, history, step, isBotThinking]
);


  /* ================= BLACK MOVE ================= */
  const makeBotMove = async (currentGame) => {
    if (currentGame.turn() !== "b" || currentGame.isGameOver()) return;

    setIsBotThinking(true);

    try {
      const prompt = `You are a chess AI playing BLACK.FEN: ${currentGame.fen()}Return ONE legal move in UCI format like e7e5.ONLY the move.`;
      const res = await fetch(`${GEMINI_ENDPOINT}?key=${GEMINI_API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      });

      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

      const uci = text.match(/[a-h][1-8][a-h][1-8]/)?.[0];

      let newGame = new Chess(currentGame.fen());
      let move = null;

      // 👉 thử Gemini
      if (uci) {
        move = newGame.move({
          from: uci.slice(0, 2),
          to: uci.slice(2, 4),
          promotion: "q",
        });
      }

      if (!move) {
        const legal = currentGame.moves({ verbose: true });
        const random = legal[Math.floor(Math.random() * legal.length)];
        newGame.move(random);
      }

      const newHistory = history.slice(0, step + 1);
      setHistory([...newHistory, newGame.fen()]);
      setStep(newHistory.length);
    } catch (e) {
      console.error("Bot error:", e);
    } finally {
      setIsBotThinking(false);
    }
  };

  /* ================= AUTO BOT ================= */
  useEffect(() => {
    if (game.turn() === "b" && !game.isGameOver()) {
      const t = setTimeout(() => makeBotMove(game), 600);
      return () => clearTimeout(t);
    }
  }, [game]);

  /* ================= CONTROLS ================= */
  const undo = () => step > 0 && setStep(step - 1);
  const redo = () => step < history.length - 1 && setStep(step + 1);
  const reset = () => {
    setHistory([new Chess().fen()]);
    setStep(0);
  };

  /* ================= UI ================= */
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 20 }}>
      <h3 style={{ textAlign: "center" }}>
        {getGameResult(game)
          ? getGameResult(game)
          : isBotThinking
          ? "🤖 Quân Đen đang suy nghĩ..."
          : game.turn() === "w"
          ? "Lượt của bạn (Trắng)"
          : "Lượt quân Đen"}
      </h3>


      <div
  style={{ display: "flex", paddingLeft: 130 }}
>
  <Chessboard
    position={game.fen()}
    onPieceDrop={onDrop}
    arePiecesDraggable={!isBotThinking}
    boardWidth={410}
  />
</div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 10,
          marginTop: 15,
        }}
      >
        <button class="btn btn-primary" onClick={undo} disabled={step === 0}>
          ⬅ Undo
        </button>
        <button className="btn btn-primary" onClick={redo} disabled={step === history.length - 1}>
          Redo ➡
        </button>
        <button class="btn btn-danger" onClick={reset}>♻ New Game</button>
      </div>
    </div>
  );
};

export default ChessGame;
