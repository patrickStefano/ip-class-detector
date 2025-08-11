import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const app = express();
app.use(cors());
app.use(express.json());

// Open SQLite database
const db = await open({
  filename: "./database.sqlite",
  driver: sqlite3.Database
});

// Create table if not exists
await db.exec(`CREATE TABLE IF NOT EXISTS ip_addresses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip TEXT NOT NULL,
  ip_class TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`);

// Save IP to database
app.post("/save-ip", async (req, res) => {
  const { ip, ipClass } = req.body;
  if (!ip || !ipClass) {
    return res.status(400).json({ error: "IP and IP class are required" });
  }
  await db.run("INSERT INTO ip_addresses (ip, ip_class) VALUES (?, ?)", [ip, ipClass]);
  res.json({ message: "IP saved successfully" });
});

// Default route
app.get("/", (req, res) => {
  res.send("Welcome to the IP Class Detector API 🚀");
});

// Get all IPs
app.get("/ips", async (req, res) => {
  const rows = await db.all("SELECT * FROM ip_addresses ORDER BY created_at DESC");
  res.json(rows);
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
