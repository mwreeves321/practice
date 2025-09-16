// index.js (CommonJS so no extra config needed)
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// in-memory data
const db = {
  "1": { id: "1", name: "Andy", role: "prof" }
};

app.use(cors());
app.use(express.json());

// health check
app.get("/", (req, res) => {
  res.send("OK: API is up");
});

// list
app.get("/people", (req, res) => {
  res.json(Object.values(db));
});

// get one
app.get("/people/:id", (req, res) => {
  const person = db[req.params.id];
  if (!person) return res.status(404).json({ error: "Not found" });
  res.json(person);
});

// create
app.post("/people", (req, res) => {
  const { name, role } = req.body || {};
  if (!name) return res.status(400).json({ error: "name is required" });

  const id = String(Math.floor(Math.random() * 1e9));
  const person = { id, name, role: role ?? null };
  db[id] = person;
  res.status(201).json(person);
});

// update
app.put("/people/:id", (req, res) => {
  const existing = db[req.params.id];
  if (!existing) return res.status(404).json({ error: "Not found" });

  const { name, role } = req.body || {};
  db[req.params.id] = {
    ...existing,
    ...(name !== undefined ? { name } : {}),
    ...(role !== undefined ? { role } : {})
  };
  res.json(db[req.params.id]);
});

// delete
app.delete("/people/:id", (req, res) => {
  if (!db[req.params.id]) return res.status(404).json({ error: "Not found" });
  delete db[req.params.id];
  res.json({ ok: true });
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
