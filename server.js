/** @format */

const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_SERVICE_URL = process.env.VITE_API_HOST;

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
