import React from "react";
import "./App.css";

const wishes = [
  "✨ May this Vishu bring joy and abundance into your life.",
  "🌸 Let this new year be filled with hope and positivity.",
  "💫 Wishing you and your family a blessed Vishu!",
  "🌼 May prosperity and happiness follow you always.",
];

function App() {
  const shareOnWhatsApp = () => {
    const text = "🌼 Happy Vishu! Wishing you prosperity and happiness!";
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="container">
      <h1 className="title">🌼 Happy Vishu 🌼</h1>
      <p className="subtitle">
        Wishing you prosperity, happiness, and success!
      </p>

      <div className="cards">
        {wishes.map((wish, index) => (
          <div key={index} className="card">
            {wish}
          </div>
        ))}
      </div>

      <button className="share-btn" onClick={shareOnWhatsApp}>
        📤 Share on WhatsApp
      </button>
    </div>
  );
}

export default App;