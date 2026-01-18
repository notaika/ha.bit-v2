import mysql from "mysql2/promise";
import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.join(import.meta.dirname, "../../.env"),
});

// using createPool vs. createConnection
const connectPool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "test",
  database: process.env.DB_NAME || "habit_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Helper function to check connection
export const checkConnection = async () => {
  try {
    const connection = await connectPool.getConnection();
    console.log("Connected to MySQL db (via pool.");
    connection.release();
  } catch (e) {
    console.error("Database connection failed: ", e);
  }
};

export default connectPool;
