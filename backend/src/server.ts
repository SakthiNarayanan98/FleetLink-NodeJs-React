// backend/src/server.ts

import dotenv from "dotenv";
import app from "./app";
import connectDB from "./config/db";
import swaggerUi from "swagger-ui-express";
import  swaggerDocument   from "../../backend/docs/swagger.json";

dotenv.config();

const PORT = process.env.PORT || 5000;

// Connect to MongoDB first, then start server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });

  // Swagger documentation route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
