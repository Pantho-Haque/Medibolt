// database/migrate.js
import { db } from "./db.js";
import "dotenv/config";
import { promises as fs } from "fs";
import { FileMigrationProvider, Migrator } from "kysely";
import * as path from "path";

async function migrateToLatest() {
  const migrator = new Migrator({
    db,
    provider: new FileMigrationProvider({
      fs,
      path,
      migrationFolder: path.resolve(process.cwd(), "migrations"),
    }),
  });

  const { error, results } = await migrator.migrateToLatest();

  results?.forEach((it) => {
    if (it.status === "Success") {
      console.log(`Migration "${it.migrationName}" executed successfully`);
    } else if (it.status === "Error") {
      console.error(`Failed to execute migration "${it.migrationName}"`);
    }
  });

  if (error) {
    console.error("Failed to migrate:", error);
    process.exit(1);
  }

  await db.destroy();
}

async function resetMigrations() {
  const migrator = new Migrator({
    db,
    provider: new FileMigrationProvider({
      fs,
      path,
      migrationFolder: path.resolve(process.cwd(), "migrations"),
    }),
  });

  const { error, results } = await migrator.migrateDown();

  results?.forEach((it) => {
    if (it.status === "Success") {
      console.log(`Migration "${it.migrationName}" reverted successfully`);
    } else if (it.status === "Error") {
      console.error(`Failed to revert migration "${it.migrationName}"`);
    }
  });

  if (error) {
    console.error("Failed to reset migrations:", error);
    process.exit(1);
  }

  await db.destroy();
}

export { migrateToLatest, resetMigrations };

// Check command line arguments
const command = process.argv[2];

// Run if called directly (ES module way)
if (import.meta.url === `file://${process.argv[1]}`) {
  if (command === "reset") {
    resetMigrations()
      .then(() => {
        console.log(" Migrations reset completed!");
        process.exit(0);
      })
      .catch((error) => {
        console.error(" Migration reset failed:", error);
        process.exit(1);
      });
  } else {
    migrateToLatest()
      .then(() => {
        console.log(" Migration completed!");
        process.exit(0);
      })
      .catch((error) => {
        console.error(" Migration failed:", error);
        process.exit(1);
      });
  }
}