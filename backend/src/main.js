import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";
import initializeDatabase from "./db/index.js";

import { PORT } from "./constants/config.js";

const startServer = async () => {
  try {
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);

    process.exit(1);
  }
};

startServer();
