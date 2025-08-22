// migrations/004_create_prescription.js
import { sql } from 'kysely'

export async function up(db) {
  await db.schema
    .createTable('prescriptions')
    .addColumn('id', 'uuid', (col) => 
      col.primaryKey().defaultTo(sql`gen_random_uuid()`).unique()
    )
    .addColumn('patient_id', 'uuid', (col) => col.references('patients.id').notNull())
    .addColumn('hospital_id', 'uuid', (col) => col.references('hospitals.id').notNull())
    .addColumn('doctor_id', 'uuid', (col) => col.references('doctors.id').notNull())
    .addColumn('symptoms', 'text')
    .addColumn('lab_tests_recommended', 'jsonb') // "json ['blood_test', 'xray', etc.]"
    .addColumn('prescription_Link', 'varchar(255)') //(IPFS hash for files)
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db) {
  await db.schema.dropTable('prescriptions').ifExists().execute();
}
