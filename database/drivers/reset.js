// database/reset.js
import { db } from "./db.js";
import "dotenv/config";
import { sql } from "kysely";

async function resetDatabase() {
  try {
    console.log("🔄 Starting database reset...");

    // Get all table names
    const tables = await sql`
      SELECT tablename 
      FROM pg_tables 
      WHERE schemaname = 'public'
    `.execute(db);

    if (tables.rows.length === 0) {
      console.log("✅ No tables found to drop");
      return;
    }

    console.log(
      `📋 Found ${tables.rows.length} tables:`,
      tables.rows.map((t) => t.tablename)
    );

    // Drop all tables in correct order (handle dependencies)
    for (const table of tables.rows) {
      console.log(`🗑️  Dropping table: ${table.tablename}`);
      await sql`DROP TABLE IF EXISTS ${sql.id(
        table.tablename
      )} CASCADE`.execute(db);
    }

    console.log("✅ All tables dropped successfully");
  } catch (error) {
    console.error("❌ Error during database reset:", error);
    throw error;
  } finally {
    await db.destroy();
  }
}

export { resetDatabase };

// Run if called directly (ES module way)
if (import.meta.url === `file://${process.argv[1]}`) {
  resetDatabase()
    .then(() => {
      console.log("🎉 Database reset completed!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("💥 Database reset failed:", error);
      process.exit(1);
    });
}