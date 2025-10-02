// C:\Users\Satyam\OneDrive\Desktop\microservices-project\product-service\server.js
import express from "express";
import productRoutes from "./routes/productRoutes.js";

const app = express();
app.use(express.json());
app.use("/", productRoutes);

app.listen(4003, () => console.log("✅ Product Service running on 4003"));
