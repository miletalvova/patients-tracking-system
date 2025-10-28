const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const Queue = require("./QueueService");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });
const port = 8003;

app.use(express.json());

const queue = new Queue();

let currentNumber = generateRandomNumber();

function generateRandomNumber() {
  return Math.floor(Math.random() * 1001);
}

function sendMessage(type, data) {
  const message = JSON.stringify({ type, ...data });
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

wss.on("connection", (ws) => {
  ws.send(
    JSON.stringify({
      type: "current_number",
      number: currentNumber,
    })
  );
  console.log("Client connected.");

  let nextInLine = queue.nextInLine();
  console.log(nextInLine);
  ws.send(
    JSON.stringify({
      type: "next_number",
      number: nextInLine,
    })
  );
  ws.on("message", (message) => {
    console.log(`Received message: ${message}`);
    try {
      const { type } = JSON.parse(message);

      if (type === "take_number") {
        queue.enqueue(currentNumber);
        console.log("Queue:", queue.print());

        currentNumber = generateRandomNumber();
        sendMessage("new_number", { number: currentNumber });

        nextInLine = queue.nextInLine();
        sendMessage("next_number", { number: nextInLine });
      }

      if (type === "call_patient") {
        queue.dequeue();
        nextInLine = queue.nextInLine();
        sendMessage("next_number", { number: nextInLine });
      }
    } catch (error) {
      console.error("Error:", error.message);
    }
  });

  ws.on("close", () => {
    console.log("Client disconnected.");
  });
});

app.get("/ping", (req, res) => {
  res.send("pong");
});

server.listen(port, () => {
  console.log(`Server microservice running on port ${port}`);
});
