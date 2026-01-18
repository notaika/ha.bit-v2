import fs from "fs";
import path from "path";
import db from "../db.js";

// Like knex migrate; a script that reads .sql file and sends it to database
const initDB = async () => {
  try {
    // Get sql path and read sql file
    const sqlPath = path.join(import.meta.dirname, "schema.sql");
    const sqlData = fs.readFileSync(sqlPath, "utf8");

    console.log("Running table setup...");

    // Multiple tables, split queries by semi-colon
    const queries = sqlData
      .split(";")
      .filter((query) => query.trim().length > 0);

    for (const query of queries) {
      await db.query(query);
    }

    console.log("Database tables created.");
    process.exit(0);
  } catch (e) {
    console.error("Failed to initialize database: ", e);
    process.exit(1);
  }
};

initDB();
