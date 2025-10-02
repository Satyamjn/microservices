import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();



// Auth service
app.use(
  "/auth",
  createProxyMiddleware({
    target: "http://localhost:4001",
    changeOrigin: true,
    pathRewrite: { "^/auth": "" },
  })
);

// User service
app.use(
  "/users",
  createProxyMiddleware({
    target: "http://localhost:4002",
    changeOrigin: true,
    pathRewrite: { "^/users": "" },
  })
);

// Product service
app.use(
  "/products",
  createProxyMiddleware({
    target: "http://localhost:4003",
    changeOrigin: true,
    pathRewrite: { "^/products": "" },
  })
);
             
// Order service
app.use(
  "/orders",
  createProxyMiddleware({
    target: "http://localhost:4004",
    changeOrigin: true,
    pathRewrite: { "^/orders": "" },
  })
);

app.get("/", (req, res) => {
  res.send("🚀 API Gateway is running. Use /auth, /users, /products, /orders");
});

app.listen(4000, () => console.log("🚀 API Gateway running on 4000"));
