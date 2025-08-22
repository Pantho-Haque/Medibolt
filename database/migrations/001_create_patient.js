// migrations/001_create_patient.js
import { sql } from 'kysely'

export async function up(db) {
  await db.schema
    .createTable('patients')
    .addColumn('id', 'uuid', (col) => 
      col.primaryKey().defaultTo(sql`gen_random_uuid()`).unique()
    )
    .addColumn('public_key', 'varchar(255)', (col) => col.notNull())
    .addColumn('salt', 'varchar(255)', (col) => col.notNull())
    .addColumn('email', 'varchar(255)', (col) => col.notNull().unique())
    .addColumn('name', 'varchar(255)', (col) => col.notNull())
    .addColumn('date_of_birth', 'date', (col) => col.notNull())
    .addColumn('gender', 'varchar(10)', (col) => col.notNull().check(sql`gender IN ('male', 'female', 'other')`))
    .addColumn('phone', 'varchar(20)', (col) => col.notNull())
    .addColumn('address', 'text')
    .addColumn('blood_group', 'varchar(10)')
    .addColumn('allergies', 'text')
    .addColumn('chronic_conditions', 'text')
    .addColumn('current_medications', 'text')
    .addColumn('insurance_info', 'text')
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db) {
  await db.schema.dropTable('patients').ifExists().execute();
}

