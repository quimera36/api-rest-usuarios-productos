import express from "express";

import userRoutes from "./routes/users.js";
import productRoutes from "./routes/products.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/products", productRoutes);

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});