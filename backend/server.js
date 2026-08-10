const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

app.get("/", (req, res) => {
  res.send("Backend is running");
});
let messages = [];

// API to fetch all previous messages
app.get("/api/messages", (req, res) => {
  res.json(messages);
});

// API to send a new message
app.post("/api/messages", (req, res) => {
  const { sender, text } = req.body;

  if (!text || !sender) {
    return res.status(400).json({ error: "Sender and text are required" });
  }

  const newMessage = {
    id: Date.now(),
    sender,
    text,
    timestamp: new Date().toISOString()
  };

  messages.push(newMessage);
  io.emit("receiveMessage", newMessage);

  res.status(201).json(newMessage);
});
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("A user disconnected:", socket.id);
  });
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});