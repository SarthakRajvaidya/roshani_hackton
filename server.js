// server.js
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ================== API ROUTES ==================

// Generate AI summary
app.post("/api/summary", (req, res) => {
  const { text, length } = req.body;

  if (!text || text.trim() === "") {
    return res.json({ summary: "No notes provided to summarize." });
  }

  let summary = "";
  if (length === "short") {
    summary = "Short summary: Key points captured briefly.";
  } else if (length === "medium") {
    summary = "Medium summary: A moderate-length summary covering important points and context.";
  } else {
    summary = "Long summary: A detailed, multi-point summary covering main ideas, conclusions, and suggested actions.";
  }

  // Simulate slightly different content depending on text length
  if (text.length > 400) {
    summary += " (Note: input was long — more details included.)";
  }

  res.json({ summary });
});

// Generate Flashcards
app.post("/api/flashcards", (req, res) => {
  const { text } = req.body;
  if (!text || text.trim() === "") {
    return res.json({ flashcards: [] });
  }

  // Very simple deterministic mock flashcards for demonstration
  const flashcards = [
    { question: "What is the main goal of this app?", answer: "To create and manage notes with AI-assisted features." },
    { question: "Name two features.", answer: "Voice input and AI-generated summaries/flashcards." },
    { question: "What can outlines be used for?", answer: "Organizing notes into structured sections for review or presentations." }
  ];

  res.json({ flashcards });
});

// Generate Outline
app.post("/api/outline", (req, res) => {
  const { text } = req.body;
  if (!text || text.trim() === "") {
    return res.json({ outline: "No notes provided for outline." });
  }

  // Simple pseudo-outline
  const outline = `# Generated Outline
## 1. Overview
- Purpose & main idea
## 2. Key Points
- Point A
- Point B
## 3. Details
- Subpoints and examples
## 4. Next Steps
- Actions and reminders`;

  res.json({ outline });
});

// Chatbot
app.post("/api/chat", (req, res) => {
  const { message } = req.body;
  if (!message || message.trim() === "") {
    return res.json({ reply: "Please type something to chat." });
  }
  // Very simple deterministic reply
  const reply = `🤖 AI Assistant: I got your message: "${message}". Try asking me to summarize or generate flashcards from your notes.`;
  res.json({ reply });
});

// Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
