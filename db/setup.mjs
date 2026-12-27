import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

const existing = await sql`
  SELECT table_name FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name IN ('restaurants', 'reviews')`;

if (existing.length === 0) {
  const file = await readFile(new URL("./schema.sql", import.meta.url), "utf8");
  const statements = file.replace(/^--.*$/gm, "").split(";").map((s) => s.trim()).filter(Boolean);
  // All or nothing: a half-built database is worse than none.
  await sql.transaction(statements.map((s) => sql.query(s)));
  console.log("Tables created and sample data added.");
} else {
  console.log("Tables already exist, nothing changed.");
}

console.table(await sql`SELECT * FROM restaurants ORDER BY id`);
console.table(await sql`SELECT * FROM reviews ORDER BY id`);
