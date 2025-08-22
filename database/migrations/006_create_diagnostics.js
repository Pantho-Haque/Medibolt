// migrations/006_create_diagnostics.js
import { sql } from 'kysely'

export async function up(db) {
  await db.schema
    .createTable('diagnostics')
    .addColumn('id', 'uuid', (col) => 
      col.primaryKey().defaultTo(sql`gen_random_uuid()`).unique()
    )
    .addColumn('patient_id', 'uuid', (col) => col.references('patients.id').notNull())
    .addColumn('hospital_id', 'uuid', (col) => col.references('hospitals.id').notNull())
    .addColumn('doctor_id', 'uuid', (col) => col.references('doctors.id').notNull())
    .addColumn('test_type', 'varchar(100)', (col) => col.notNull())
    .addColumn('file_path', 'varchar(255)')
    .addColumn('status', 'varchar(20)', (col) => 
      col.notNull().check(sql`status IN ('ordered', 'completed')`).defaultTo('ordered')
    )
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db) {
  await db.schema.dropTable('diagnostics').ifExists().execute();
}
