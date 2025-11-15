const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { getGeminiResponse } = require("./services/geminiService");
const { getWebsiteContent } = require("./services/websiteScraper");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Here is where you call it
app.post("/api/chat", async (req, res) => {
  const { prompt } = req.body;

  try {
    const context = await getWebsiteContent("https://wings9.ae/");
    const answer = await getGeminiResponse(prompt, context);
    res.json({ answer });
  } catch (err) {
    console.error("❌ Chat Error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
