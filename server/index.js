require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "WhatsApp AI Writer Server is running!" });
});

app.post("/api/generate", async (req, res) => {
  const { topic, language, length, tone } = req.body;

  if (!topic || !topic.trim()) {
    return res.status(400).json({ error: "Topic is required" });
  }

  const langMap = {
    hindi: "Hindi (Devanagari script)",
    hinglish: "Hinglish (Roman Hindi mixed with English)",
    english: "English",
    gujarati: "Gujarati (Gujarati script)",
  };

  const lengthMap = {
    short: "1-2 lines, very concise",
    medium: "3-5 lines, balanced",
    long: "detailed, 6-10 lines",
  };

  const prompt = `Write a WhatsApp message for the following topic: "${topic}"

Requirements:
- Language: ${langMap[language] || langMap.english}
- Tone: ${tone || "friendly"}
- Length: ${lengthMap[length] || lengthMap.medium}
- Make it natural and conversational, suitable for WhatsApp
- Use appropriate WhatsApp-style formatting (emojis where fitting)
- Do NOT include any explanation or preamble, just write the message directly
- Do NOT include quotes around the message`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);

    const generatedText = data.choices[0].message.content.trim();
    res.json({ message: generatedText });
  } catch (error) {
    console.error("Groq API Error:", error.message);
    res.status(500).json({
      error: "Failed to generate message. Check your Groq API key.",
      details: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`\n✅ Server running at http://localhost:${PORT}`);
  console.log(`📡 API endpoint: http://localhost:${PORT}/api/generate\n`);
});