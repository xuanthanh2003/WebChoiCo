import React, { useState, useEffect, useCallback } from 'react';
import { Container, Button, Alert, Spinner } from 'react-bootstrap';

// 🔑 API KEY + ENDPOINT
const GEMINI_API_KEY = "AIzaSyCdU2TDUASiiKiEWXrzp3OZ3VjjuPaLdzY";
const GEMINI_ENDPOINT ="https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent";

// KIỂM TRA THẮNG THUA
const checkWinner = (squares) => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

const Ecommerce = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);
  const [isBotThinking, setIsBotThinking] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const winner = checkWinner(board);
  const isDraw = !winner && board.every(Boolean);
  
  // 🤖 GỌI GEMINI API
 
  const makeBotMove = useCallback(async (currentBoard) => {
    if (winner || isDraw) return;
    setIsBotThinking(true);

    try {
      const boardString = currentBoard
        .map((v, i) => `[${i}]:${v || " "}`)
        .join(", ");

      const prompt = `
        You are an AI playing Tic-Tac-Toe as 'O'.
        Current board: ${boardString}
        'X' is the opponent.
        Pick ONE valid empty cell index (0–8).
        ONLY reply with the number. No text. No explanation.
      `;

      const response = await fetch(
        `${GEMINI_ENDPOINT}?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
      const moveIndex = parseInt(text.match(/\d/)?.[0]);

      if (!isNaN(moveIndex) && currentBoard[moveIndex] === null) {
        const newBoard = [...currentBoard];
        newBoard[moveIndex] = "O";
        setBoard(newBoard);
        setXIsNext(true);
      } else {
        throw new Error("Invalid API response");
      }
    } catch (err) {
      console.error("Bot fallback:", err);

      const empty = currentBoard.findIndex((v) => v === null);
      if (empty !== -1) {
        const newBoard = [...currentBoard];
        newBoard[empty] = "O";
        setBoard(newBoard);
        setXIsNext(true);
      }
    } finally {
      setIsBotThinking(false);
    }
  }, [winner, isDraw]);

  // BOT tự đi
  useEffect(() => {
    if (gameStarted && !xIsNext && !winner && !isDraw) {
      const t = setTimeout(() => makeBotMove(board), 500);
      return () => clearTimeout(t);
    }
  }, [xIsNext, winner, isDraw, board, gameStarted, makeBotMove]);

  // Cập nhật status
  useEffect(() => {
    if (!gameStarted) setStatusMessage("Nhấn 'Bắt đầu' để chơi");
    else if (winner) setStatusMessage(winner === "X" ? "🎉 Bạn thắng!" : "💀 Bot thắng!");
    else if (isDraw) setStatusMessage("🤝 Hòa!");
    else if (isBotThinking) setStatusMessage("🤖 Bot đang nghĩ...");
    else setStatusMessage("Lượt của bạn (X)");
  }, [winner, isDraw, isBotThinking, gameStarted]);

  const handleSquareClick = (index) => {
    if (board[index] || winner || isBotThinking || !gameStarted) return;
    const newBoard = [...board];
    newBoard[index] = "X";
    setBoard(newBoard);
    setXIsNext(false);
  };

  const handleStartGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    setGameStarted(true);
    setIsBotThinking(false);
  };

  // ==========================================
  // 🎨 UI — KHÔNG ẢNH HƯỞNG LAYOUT GỐC
  // ==========================================
  return (
    <Container style={{ maxWidth: "800px" }}>
      <div className="text-center mb-4">
        <h1 className="text-primary fw-bold">Gemini Tic-Tac-Toe</h1>
      </div>

      <Alert variant={winner ? (winner === "X" ? "success" : "danger") : "info"} className="text-center">
        <strong>{statusMessage}</strong>
        {isBotThinking && <Spinner animation="border" size="sm" className="ms-2" />}
      </Alert>

      <div className="d-flex justify-content-center mb-4">
        <div className="p-3 bg-white shadow rounded" style={{ width: "fit-content" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 80px)", gap: "10px" }}>
            {board.map((cell, index) => (
              <Button
                key={index}
                variant={cell === "X" ? "outline-danger" : cell === "O" ? "outline-primary" : "outline-secondary"}
                style={{ width: "80px", height: "80px", fontSize: "2rem", fontWeight: "bold" }}
                onClick={() => handleSquareClick(index)}
                disabled={!!cell || !!winner || isBotThinking || !gameStarted}
              >
                {cell}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center">
        <Button
          variant={gameStarted ? "warning" : "success"}
          size="lg"
          onClick={handleStartGame}
          style={{ minWidth: "100px" }}
        >
          {gameStarted ? "🔄 Chơi Lại" : "▶️ Bắt đầu Game"}
        </Button>
      </div>

      <p className="mt-3 text-muted text-center" style={{ fontSize: "0.8rem" }}></p>
    </Container>
  );
};

export default Ecommerce;
