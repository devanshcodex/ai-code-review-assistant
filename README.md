# AI Code Review Assistant 🤖

A GenAI-powered developer tool that analyzes code using the Claude API and returns structured feedback covering bug detection, refactoring suggestions, and auto-generated documentation.

Built with: **Node.js · Express.js · Claude API · Vanilla JS**

---

## Features
- 🐛 Bug detection with severity levels (high / medium / low)
- 🔧 Refactoring suggestions with before/after code diffs
- 📚 Auto-generated documentation (overview, functions, usage example)
- ✅ Best practices analysis
- 🌐 Works with any language: JavaScript, Python, Java, C++, and more

---

## Setup Locally

### 1. Clone the repo
```bash
git clone https://github.com/devanshcodex/ai-code-review-assistant.git
cd ai-code-review-assistant
```

### 2. Install dependencies
```bash
npm install
```

### 3. Add your API key
```bash
cp .env.example .env
```
Open `.env` and replace `your_anthropic_api_key_here` with your actual key from https://console.anthropic.com

### 4. Run locally
```bash
npm start
```
Visit http://localhost:3000

---

## Deploy to Render (Free)

1. Push this repo to GitHub (see steps below)
2. Go to https://render.com and sign in with GitHub
3. Click **New → Web Service**
4. Select your repo
5. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variable:** `ANTHROPIC_API_KEY` = your key
6. Click **Deploy** — you'll get a live URL like `ai-code-review.onrender.com`

---

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: AI Code Review Assistant"
git branch -M main
git remote add origin https://github.com/devanshcodex/ai-code-review-assistant.git
git push -u origin main
```

---

## Tech Stack
- **Backend:** Node.js, Express.js
- **AI:** Anthropic Claude API (claude-opus-4-5)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Deployment:** Render
