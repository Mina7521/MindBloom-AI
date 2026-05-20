const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const model = genAI.getGenerativeModel({
      model: "gemini-flash-latest"
    });

    const result = await model.generateContent(
      `You are a supportive mental health assistant. Reply briefly and kindly.\nUser: ${message}`
    );

    const reply = result.response.text();

    res.json({ reply });

  } catch (error) {
    console.log("Gemini Error:", error.message);
console.log(error);
    res.status(500).json({
      reply: "AI service unavailable"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});