# 🤖 AI Code Review Assistant

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Claude API](https://img.shields.io/badge/Claude%20API-D4A843?style=for-the-badge&logo=anthropic&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)

**A GenAI-powered developer tool that reviews your code in seconds — detecting bugs, suggesting refactors, and auto-generating documentation using the Anthropic Claude API.**

### 🌐 [Live Demo → ai-code-review-assistant-pvyl.onrender.com](https://ai-code-review-assistant-pvyl.onrender.com)

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🐛 **Bug Detection** | Identifies bugs with severity levels — High, Medium, Low |
| 🔧 **Refactoring Suggestions** | Before/after code diffs with clear explanations |
| 📚 **Auto Documentation** | Generates function docs, overview, and usage examples |
| ✅ **Best Practices** | Checks your code against industry standards |
| 🌐 **Multi-language** | Works with JavaScript, Python, Java, C++, and more |
| ⚡ **Agentic Pipeline** | Multi-step SDLC review in a single Claude API call |

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **AI Engine:** Anthropic Claude API (`claude-opus-4-5`)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Deployment:** Render
- **AI Tools Used:** Claude, GitHub Copilot, Cursor

---

## 🔮 How It Works

1. User pastes code into the editor
2. Frontend sends code to `/api/review` endpoint
3. Server builds an agentic prompt and calls Claude API
4. Claude returns structured JSON with bugs, refactors, docs, and best practices
5. Frontend renders the results in a clean, interactive UI

---

## 🚀 Run Locally

```bash
# Clone the repo
git clone https://github.com/devanshcodex/ai-code-review-assistant.git
cd ai-code-review-assistant

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Open .env and add your ANTHROPIC_API_KEY from console.anthropic.com

# Start the server
npm start
```

Visit **http://localhost:3000** 🎉

---

## 📁 Project Structure

```
ai-code-review-assistant/
├── public/
│   └── index.html       # Frontend UI
├── server.js            # Express server + Claude API integration
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

---

<div align="center">

Built with ❤️ by [Devansh Sawla](https://github.com/devanshcodex) · Powered by [Anthropic Claude](https://anthropic.com)

</div>
