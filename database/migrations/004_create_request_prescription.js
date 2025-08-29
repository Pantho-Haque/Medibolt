// migrations/001_create_patient.js
import { sql } from 'kysely'

export async function up(db) {
  await db.schema
    .createTable('request_prescription')
    .addColumn('id', 'uuid', (col) => 
      col.primaryKey().defaultTo(sql`gen_random_uuid()`).unique()
    )
    .addColumn('patient_id', 'uuid', (col) => col.references('patients.id').notNull())
    .addColumn('doctor_id', 'uuid', (col) => col.references('doctors.id').notNull())
    .addColumn('current_problem', 'text',(col) => col.notNull())
    .addColumn('patient_name', 'text', (col) => col.notNull())
    .addColumn('patient_email', 'text', (col) => col.notNull())
    .addColumn('patient_gender', 'text', (col) => col.notNull())
    .addColumn('patient_blood_group', 'text')
    .addColumn('patient_allergies', 'text')
    .addColumn('patient_chronic_conditions', 'text')
    .addColumn('patient_current_medications', 'text')
    .addColumn("patient_medical_records", 'text', (col) => col.notNull())
    .addColumn("status", 'varchar(20)', (col) => col.notNull().check(sql`status IN ('pending','canceled', 'approved', 'rejected')`).defaultTo('pending'))
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db) {
  await db.schema.dropTable('request_prescription').ifExists().execute();
}

