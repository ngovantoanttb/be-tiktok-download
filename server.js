/** @format */

const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
require("dotenv").config();
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
const API_SERVICE_URL = process.env.VITE_API_HOST;

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://tikno.vercel.app",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);
app.use(express.json());

// Proxy endpoints
app.use(
  "/api",
  createProxyMiddleware({
    target: API_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: {
      "^/api": "", // remove /api prefix when forwarding
    },
  })
);

// Start the Proxy
app.listen(PORT, () => {
  console.log(`Proxy server is running on port ${PORT}`);
});
