// migrations/005_create_medical_records.js
import { sql } from 'kysely'

export async function up(db) {
  await db.schema
    .createTable('prescriptions')
    .addColumn('id', 'uuid', (col) => 
      col.primaryKey().defaultTo(sql`gen_random_uuid()`).unique()
    )
    .addColumn('patient_id', 'uuid', (col) => col.references('patients.id').notNull())
    .addColumn('doctor_id', 'uuid', (col) => col.references('doctors.id').notNull())
    .addColumn('hospital_id', 'uuid', (col) => col.references('hospitals.id').notNull())
    .addColumn('pres_req_id', 'uuid', (col) => col.references('request_prescription.id').notNull())
    .addColumn('record_type', 'text')
    .addColumn("title", 'text', (col) => col.notNull())
    .addColumn("issue_date", 'text', (col) => col.notNull())
    .addColumn('file_name', 'text', (col) => col.notNull())
    .addColumn('file_type', 'text', (col) => col.notNull())
    .addColumn('file_size', 'text', (col) => col.notNull())
    .addColumn('file_link', 'text', (col) => col.notNull())
    .addColumn('description', 'text')
    .addColumn('is_deleted', 'boolean', (col) => col.notNull().defaultTo(false))
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db) {
  await db.schema.dropTable('prescriptions').ifExists().execute();
} 
