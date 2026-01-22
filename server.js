const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Schema
const LogSchema = new mongoose.Schema({
  status: String,
  name: String,
  id: Number,
  timestamp: String,
  createdAt: { type: Date, default: Date.now }
});

const Log = mongoose.model("Log", LogSchema);

// ✅ MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ Mongo error:", err));

app.get("/", (req, res) => {
  res.send("✅ ESP32 Mongo API Running!");
});

app.post("/log", async (req, res) => {
  try {
    const { status, name, id, timestamp } = req.body;

    if (!status || !name || id === undefined || !timestamp) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const saved = await Log.create({ status, name, id, timestamp });
    res.json({ message: "✅ Log stored", saved });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("✅ Server started on", PORT));
    