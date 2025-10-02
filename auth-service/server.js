// C:\Users\Satyam\OneDrive\Desktop\microservices-project\auth-service\server.js
import express from "express";
import authRoutes from "./routes/authRoutes.js";

const app = express();
app.use(express.json());
app.use("/", authRoutes);

app.listen(4001, () => console.log("✅ Auth Service running on 4001"));
