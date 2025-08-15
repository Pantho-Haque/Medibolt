import { promises as fs, readdirSync } from "fs";
import path from "path";
import { db } from "./db.js";

export async function runSeeds() {
  try {
    const seedsDirectory = path.join(process.cwd(), "seeds");

    // Check if seeds directory exists
    try {
      await fs.access(seedsDirectory);
    } catch {
      console.log("⚠️  No seeds directory found, skipping seeding");
      return;
    }

    const seedFiles = readdirSync(seedsDirectory)
      .filter((file) => file.endsWith(".js"))
      .sort(); // Run seeds in order

    for (const file of seedFiles) {
      try {
        const seed = await import(path.join(seedsDirectory, file));
        if (seed.seed) {
          await seed.seed(db);
          console.log(`✅ Seeded data from: ${file}`);
        }
      } catch (error) {
        console.error(`❌ Error seeding from ${file}:`, error);
        throw error;
      }
    }
  } catch (error) {
    console.error("❌ Error running seeds:", error);
    throw error;
  }
}

// Run if called directly (ES module way)
if (import.meta.url === `file://${process.argv[1]}`) {
  runSeeds().then(() => {
    console.log('Seeding completed');
    process.exit(0);
  }).catch((error) => {
    console.error('Seeding failed:', error);
    process.exit(1);
  });
}