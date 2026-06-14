import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import db from "./db.js";
import { ApiError } from "../utils/ApiError.js";
import { SYSTEM_ERRORS } from "../constants/systemErrors.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const initializeDatabase = async () => {
  try {
    const schemaPath = path.join(__dirname, "schema.sql");
    const schema = fs.readFileSync(schemaPath, "utf8");
    db.exec(schema);

    console.log("SQLite initialized successfully.");
    return db;
  } catch (error) {
    console.error(error);

    throw new ApiError(500, SYSTEM_ERRORS.SQLITE_CONNECTION_FAILED);
  }
};

export default initializeDatabase;
