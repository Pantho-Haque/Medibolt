// migrations/005_create_medical_records.js
import { sql } from 'kysely'

export async function up(db) {
  await db.schema
    .createTable('medical_records')
    .addColumn('id', 'uuid', (col) => 
      col.primaryKey().defaultTo(sql`gen_random_uuid()`).unique()
    )
    .addColumn('patient_id', 'uuid', (col) => col.references('patients.id').notNull())
    .addColumn('record_type', 'varchar(20)', (col) => 
      col.notNull().check(sql`record_type IN ('lab_report', 'xray', 'mri', 'prescription')`)
    )
    .addColumn('file_path', 'varchar(255)', (col) => col.notNull())
    .addColumn('description', 'text')
    .addColumn('record', 'varchar(255)')
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db) {
  await db.schema.dropTable('medical_records').ifExists().execute();
}
