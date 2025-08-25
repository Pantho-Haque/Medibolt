// migrations/001_create_patient.js
import { sql } from "kysely";

export async function up(db) {
  await db.schema
    .createTable("secrets")
    .addColumn("id", "uuid", (col) => col.primaryKey().unique())
    .addColumn("patient_secret", "text", (col) => col.notNull())
    .addColumn("doctor_secret", "text", (col) => col.notNull())
    .addColumn("hospital_secret", "text", (col) => col.notNull())
    .execute();
}

export async function down(db) {
  await db.schema.dropTable("secrets").ifExists().execute();
}
