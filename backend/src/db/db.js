import Database from "better-sqlite3";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const databasePath = path.resolve(
  process.cwd(),
  process.env.DB_PATH.replace(/^\/+/, "")
);

const db = new Database(databasePath);

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
db.pragma("synchronous = NORMAL");

export default db;
