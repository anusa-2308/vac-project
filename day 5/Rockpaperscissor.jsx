import { useState } from "react";
import "./styles.css";

const CHOICES = {
  rock: {
    label: "Rock",
    emoji: "🪨",
    beats: "scissors",
    bg: "linear-gradient(135deg, #94a3b8 0%, #475569 100%)"
  },
  paper: {
    label: "Paper",
    emoji: "📄",
    beats: "rock",
    bg: "linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)"
  },
  scissors: {
    label: "Scissors",
    emoji: "✂️",
    beats: "paper",
    bg: "linear-gradient(135deg, #f472b6 0%, #fb7185 100%)"
  }
};

const TARGET_WINS = 2;

export default function App() {
  const [userChoice, setUserChoice] = useState(null);
  const [botChoice, setBotChoice] = useState(null);
  const [scores, setScores] = useState({ user: 0, bot: 0 });
  const [roundMessage, setRoundMessage] = useState("First to 3 wins takes the match!");

  // Check if either player reached 3 wins
  const matchWinner =
    scores.user === TARGET_WINS
      ? "🎉 You Won the Match!"
      : scores.bot === TARGET_WINS
      ? "🤖 Bot Won the Match!"
      : null;

  // Dynamic background based on your last choice
  const currentBg = userChoice
    ? CHOICES[userChoice].bg
    : "linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)";

  const handlePlay = (choiceKey) => {
    if (matchWinner) return;

    const keys = Object.keys(CHOICES);
    const randomBotKey = keys[Math.floor(Math.random() * keys.length)];

    setUserChoice(choiceKey);
    setBotChoice(randomBotKey);

    if (choiceKey === randomBotKey) {
      setRoundMessage("It's a tie!");
    } else if (CHOICES[choiceKey].beats === randomBotKey) {
      setScores((prev) => ({ ...prev, user: prev.user + 1 }));
      setRoundMessage("You win this round!");
    } else {
      setScores((prev) => ({ ...prev, bot: prev.bot + 1 }));
      setRoundMessage("Bot wins this round!");
    }
  };

  const resetGame = () => {
    setUserChoice(null);
    setBotChoice(null);
    setScores({ user: 0, bot: 0 });
    setRoundMessage("First to 3 wins takes the match!");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: currentBg,
        fontFamily: "sans-serif",
        padding: "1.5rem",
        transition: "background 0.35s ease"
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.92)",
          borderRadius: "20px",
          padding: "2rem",
          maxWidth: "380px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.18)"
        }}
      >
        {/* Scoreboard */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            background: "#f1f5f9",
            padding: "0.75rem",
            borderRadius: "12px",
            marginBottom: "1.25rem",
            fontWeight: "bold",
            color: "#1e293b"
          }}
        >
          <span>You: {scores.user}</span>
          <span>Bot: {scores.bot}</span>
        </div>

        {/* Battle Display */}
        <div
          style={{
            fontSize: "2.75rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "1rem",
            margin: "0.5rem 0"
          }}
        >
          <span>{userChoice ? CHOICES[userChoice].emoji : "❓"}</span>
          <span style={{ fontSize: "1rem", color: "#94a3b8", fontWeight: "bold" }}>
            VS
          </span>
          <span>{botChoice ? CHOICES[botChoice].emoji : "🤖"}</span>
        </div>

        {/* Status / Winner Message */}
        <h2 style={{ margin: "0.5rem 0", color: "#1e293b" }}>
          {matchWinner || roundMessage}
        </h2>

        <p style={{ color: "#475569", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
          {userChoice
            ? `You picked ${CHOICES[userChoice].label} • Bot picked ${CHOICES[botChoice].label}`
            : "Choose your move below to start"}
        </p>

        {/* Action Buttons or Play Again */}
        {matchWinner ? (
          <button
            onClick={resetGame}
            style={{
              padding: "0.65rem 1.4rem",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              color: "#fff",
              backgroundColor: "#0f172a"
            }}
          >
            Play Again
          </button>
        ) : (
          <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center" }}>
            {Object.keys(CHOICES).map((key) => (
              <button
                key={key}
                onClick={() => handlePlay(key)}
                style={{
                  padding: "0.55rem 0.9rem",
                  borderRadius: "999px",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                  color: "#fff",
                  backgroundColor: userChoice === key ? "#0f172a" : "#64748b",
                  transition: "background-color 0.2s ease"
                }}
              >
                {CHOICES[key].emoji} {CHOICES[key].label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}