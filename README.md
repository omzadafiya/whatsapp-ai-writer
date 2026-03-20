# WhatsApp AI Message Writer

AI-powered WhatsApp message generator with link creator.
Built with React (frontend) + Node.js/Express (backend) + Claude AI.

---

## Project Structure

```
whatsapp-ai-writer/
├── server/              ← Express backend
│   ├── index.js         ← Main server file
│   ├── .env             ← Your API key goes here
│   └── package.json
├── client/              ← React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js
│   │   ├── index.css
│   │   ├── App.jsx
│   │   └── components/
│   │       ├── Writer.jsx   ← Main UI component
│   │       └── Writer.css
│   └── package.json
└── README.md
```

---

## Step-by-Step Setup

### Step 1 — Install Node.js

Make sure Node.js is installed. Check with:
```
node -v
npm -v
```
If not installed, download from: https://nodejs.org (LTS version recommended)

---

### Step 2 — Get Your Anthropic API Key

1. Go to https://console.anthropic.com
2. Sign in or create account
3. Click "API Keys" in the left sidebar
4. Click "Create Key" → copy the key

---

### Step 3 — Add Your API Key

Open the file: `server/.env`

Replace `your_api_key_here` with your actual key:
```
ANTHROPIC_API_KEY=sk-ant-api03-xxxxxxxxxxxxxxxx
PORT=5000
```

Save the file.

---

### Step 4 — Install Dependencies

Open Terminal (or Command Prompt on Windows).

Navigate to the project folder:
```
cd whatsapp-ai-writer
```

Install server dependencies:
```
cd server
npm install
```

Install client dependencies:
```
cd ../client
npm install
```

> Note: `npm install` in client folder may take 2-5 minutes (React installs many packages).

---

### Step 5 — Run the Project

You need to run TWO terminals at the same time.

**Terminal 1 — Start the backend server:**
```
cd whatsapp-ai-writer/server
npm run dev
```
You should see:
```
✅ Server running at http://localhost:5000
📡 API endpoint: http://localhost:5000/api/generate
```

**Terminal 2 — Start the React frontend:**
```
cd whatsapp-ai-writer/client
npm start
```
Browser will automatically open at: http://localhost:3000

---

## How to Test

### Test 1 — Backend is working
Open browser and go to: http://localhost:5000

You should see:
```json
{"status": "WhatsApp AI Writer Server is running!"}
```

### Test 2 — API is generating messages
Open a new terminal and run:
```
curl -X POST http://localhost:5000/api/generate \
  -H "Content-Type: application/json" \
  -d "{\"topic\":\"Hello test\",\"language\":\"english\",\"length\":\"short\",\"tone\":\"friendly\"}"
```
You should get back a JSON with the generated message.

### Test 3 — Full app working
1. Open http://localhost:3000
2. Type a topic like "Wish my friend happy birthday"
3. Select language, length, tone
4. Click "Generate Message with AI"
5. Message should appear with typing animation
6. "Send on WhatsApp" button should open WhatsApp Web in a tab
7. If you enter a phone number, it will open that person's chat directly

---

## Common Errors & Fixes

| Error | Fix |
|-------|-----|
| `EADDRINUSE: port 5000` | Another app using port 5000. Change PORT in `.env` to 5001 |
| `Error: API key invalid` | Check your `.env` file — API key must start with `sk-ant-` |
| `Cannot GET /api/generate` | Server is not running. Start it with `npm run dev` in server folder |
| `CORS error in browser` | Make sure server is running on port 5000 |
| White screen on localhost:3000 | Wait 30 seconds, React takes time to compile first time |

---

## Ports Used

| Service | Port | URL |
|---------|------|-----|
| Backend (Express) | 5000 | http://localhost:5000 |
| Frontend (React) | 3000 | http://localhost:3000 |

---

## Tech Stack

- **Frontend**: React 18, CSS (custom design)
- **Backend**: Node.js, Express
- **AI**: Anthropic Claude claude-sonnet-4-20250514
- **WhatsApp**: wa.me links + web.whatsapp.com direct open
