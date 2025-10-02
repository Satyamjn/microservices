// C:\Users\Satyam\OneDrive\Desktop\microservices-project\order-service\server.js
import express from "express";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();
app.use(express.json());
app.use("/", orderRoutes);

app.listen(4004, () => console.log("✅ Order Service running on 4004"));
