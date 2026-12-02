const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const FILE = path.join(__dirname, "cortes.json");

let cortes = JSON.parse(fs.readFileSync(FILE, "utf8"));

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

function save() {
  fs.writeFileSync(FILE, JSON.stringify(cortes, null, 2));
}

app.get("/api/cortes", (req, res) => {
  res.json(cortes);
});

app.use((req, res) => {
  res.status(404).json({ error: `Rota ${req.method} ${req.url} não existe.` });
});

app.listen(PORT, () => {
  console.log(`Server a correr em http://localhost:${PORT}`);
});
