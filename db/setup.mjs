import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

const existing = await sql`
  SELECT table_name FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name IN ('restaurants', 'reviews')`;

async function run(name) {
  const file = await readFile(new URL(name, import.meta.url), "utf8");
  const statements = file.replace(/^--.*$/gm, "").split(/;\s*$/m).map((s) => s.trim()).filter(Boolean);
  // All or nothing: a half-built database is worse than none.
  await sql.transaction(statements.map((s) => sql.query(s)));
  console.log(`Applied ${name}`);
}

if (existing.length === 0) await run("./schema.sql");
await run("./upgrade.sql");
await run("./upgrade-rules.sql");
await run("./upgrade-edit.sql");
await run("./upgrade-places.sql");
await run("./upgrade-cities.sql");
await run("./upgrade-photos.sql");
await run("./upgrade-demo.sql");

console.table(await sql`SELECT * FROM restaurants ORDER BY id`);
console.table(await sql`SELECT * FROM reviews ORDER BY id`);
