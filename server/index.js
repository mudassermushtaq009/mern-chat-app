const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const messages = [{ "id": 1, "user": "MuDasssR", "text": "Hello from MERN Chat!", "room": "general" }];

app.get("/api/messages", (_req, res) => {
  res.json(messages);
});

app.post("/api/messages", (req, res) => {
  const item = { id: Date.now(), ...req.body };
  messages.push(item);
  res.status(201).json(item);
});

app.listen(PORT, () => {
  console.log($(System.Collections.Hashtable.title) API running on port ${PORT});
});
