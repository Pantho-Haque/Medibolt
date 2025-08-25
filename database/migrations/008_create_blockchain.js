// migrations/001_create_patient.js
import { sql } from "kysely";

export async function up(db) {
  await db.schema
    .createTable("blockchain")
    .addColumn("id", "uuid", (col) => col.primaryKey().unique())
    .addColumn("timestamp", "timestamp", (col) => col.notNull())
    .addColumn("prev_hash", "varchar(255)", (col) => col.notNull())
    .addColumn("current_hash", "varchar(255)", (col) => col.notNull())
    .addColumn("data", "text", (col) => col.notNull())
    .addColumn("nonce", "integer", (col) => col.notNull())
    .addColumn("difficulty", "integer", (col) => col.notNull())
    .addColumn("mining_time", "integer", (col) => col.notNull())
    .execute();
}

export async function down(db) {
  await db.schema.dropTable("blockchain").ifExists().execute();
}
