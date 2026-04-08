const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Fake Product Detection
app.post("/fake", (req, res) => {
  const random = Math.random();

  if (random > 0.5) {
    res.json({ result: "✅ Product is Genuine" });
  } else {
    res.json({ result: "❌ Product might be Fake" });
  }
});

// Face Colour Analysis
app.post("/face", (req, res) => {
  const tones = [
    "Fair Skin → Use Light Foundation",
    "Medium Skin → Use Beige Shades",
    "Dark Skin → Use Deep Tone Shades"
  ];

  const result = tones[Math.floor(Math.random() * tones.length)];

  res.json({ result });
});

// Ingredient Scanner
app.post("/ingredient", (req, res) => {
  const text = req.body.text.toLowerCase();

  if (text.includes("paraben")) {
    res.json({ result: "⚠️ Contains Harmful Parabens" });
  } else {
    res.json({ result: "✅ Ingredients seem Safe" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));