const TelegramBot = require("node-telegram-bot-api");
const axios = require("axios");
const express = require("express");

// ===== ENV VARIABLES =====
const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN; // set this in Render
const CHANNEL_ID = process.env.CHANNEL_ID;         // set this in Render

const bot = new TelegramBot(TELEGRAM_TOKEN, { polling: false });

// Keep alive
const app = express();
app.get("/", (req, res) => res.send("Briton Pocket Option Bot Running"));
app.listen(process.env.PORT || 3000, () => console.log("Bot server running"));

// ===== DEMO SIGNALS =====
setInterval(async () => {
  const demoSignal = {
    asset: "EUR/USD",
    timeframe: "1m",
    signal: Math.random() > 0.5 ? "CALL" : "PUT",
    confidence: Math.floor(Math.random() * 100),
  };

  const message = `📊 Asset: ${demoSignal.asset}\n⏱ 1-min\n⚡ Signal: ${demoSignal.signal}\n💯 Confidence: ${demoSignal.confidence}%`;

  bot.sendMessage(CHANNEL_ID, message);
}, 60000); // every 60 seconds