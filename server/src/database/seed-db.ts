import fs from "fs";
import path from "path";
import db from "../db.js";

const seedDB = async () => {
  try {
    const sqlPath = path.join(import.meta.dirname, "seed.sql");
    const sqlData = fs.readFileSync(sqlPath, "utf8");

    console.log("Seeding tables...");

    const queries = sqlData
      .split(";")
      .filter((query) => query.trim().length > 0);

    for (const query of queries) {
      await db.query(query);
    }

    console.log("Database tables seeded.");
    process.exit(0);
  } catch (e) {
    console.error("Failed to seed database: ", e);
    process.exit(1);
  }
};

seedDB();
