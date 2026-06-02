import Database from 'better-sqlite3'
import dotenv from 'dotenv'

dotenv.config()

const db = new Database(process.env.DB_PATH)

db.pragma("journal_mode = WAL")
db.pragma("foreign_keys = ON")
db.pragma("synchronous = NORMAL")

export default db