// C:\Users\Satyam\OneDrive\Desktop\microservices-project\user-service\server.js
import express from "express";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(express.json());
app.use("/", userRoutes);

app.listen(4002, () => console.log("✅ User Service running on 4002"));
