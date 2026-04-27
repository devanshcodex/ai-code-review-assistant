const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";

const SYSTEM_PROMPT = `You are an expert code reviewer with deep knowledge of software engineering best practices, design patterns, and multiple programming languages. 

When reviewing code, always respond with a valid JSON object in this exact structure:
{
  "summary": "2-3 sentence overall assessment of the code",
  "score": <number 1-10>,
  "language": "detected programming language",
  "bugs": [
    { "line": "line number or range or 'General'", "issue": "description", "severity": "high|medium|low" }
  ],
  "refactoring": [
    { "title": "suggestion title", "description": "what to improve and why", "before": "original code snippet", "after": "improved code snippet" }
  ],
  "documentation": {
    "overview": "What this code does in plain English",
    "functions": [
      { "name": "function/method name", "purpose": "what it does", "params": "parameters description", "returns": "return value description" }
    ],
    "usage": "Example of how to use this code"
  },
  "bestPractices": [
    { "status": "good|bad", "message": "observation about a best practice" }
  ]
}

Be thorough, specific, and constructive. If there are no bugs, return an empty array. Always detect the language automatically.`;

app.post("/api/review", async (req, res) => {
  const { code } = req.body;
  if (!code || !code.trim()) {
    return res.status(400).json({ error: "No code provided" });
  }

  try {
    const response = await fetch(ANTHROPIC_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-opus-4-5",
        max_tokens: 4000,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: "user",
            content: `Please review the following code:\n\n\`\`\`\n${code}\n\`\`\`\n\nRespond ONLY with the JSON object, no markdown, no explanation.`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Claude API error: ${err}`);
    }

    const data = await response.json();
    const text = data.content[0].text;

    // Strip any accidental markdown fences
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    res.json(parsed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || "Something went wrong" });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
