const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");
const http = require("http");

const app = express();
const port = 8000;
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

app.use(
  "/patients",
  createProxyMiddleware({ target: "http://localhost:8001", changeOrigin: true })
);

app.use(
  "/receptionist",
  createProxyMiddleware({ target: "http://localhost:8002", changeOrigin: true })
);

const proxy = createProxyMiddleware({
  target: "http://localhost:8003",
  changeOrigin: true,
  ws: true,
});

app.use("/server", proxy);

server.on("upgrade", (req, socket, head) => {
  if (req.url.startsWith("/server")) {
    proxy.upgrade(req, socket, head);
  }
});

app.get("/", (req, res) => {
  res.send("API Gateway is running!");
});

server.listen(port, () => {
  console.log(`Gateway running on port: ${port}`);
});
