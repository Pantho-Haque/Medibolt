// migrations/002_create_doctor.js
import { sql } from 'kysely'

export async function up(db) {
  await db.schema
    .createTable('doctors')
    .addColumn('id', 'uuid', (col) => 
      col.primaryKey().defaultTo(sql`gen_random_uuid()`).unique()
    )
    .addColumn('public_key', 'varchar(255)', (col) => col.notNull())
    .addColumn('salt', 'varchar(255)', (col) => col.notNull())
    .addColumn('email', 'varchar(255)', (col) => col.notNull().unique())
    .addColumn('name', 'varchar(255)', (col) => col.notNull())
    .addColumn('hospital_id', 'uuid', (col) => col.references('hospitals.id'))
    .addColumn('authorized', 'boolean', (col) => col.notNull().defaultTo(false))
    .addColumn('speciality', 'varchar(100)', (col) => col.notNull())
    .addColumn('license_number', 'varchar(50)', (col) => col.notNull().unique())
    .addColumn('experience_years', 'integer')
    .addColumn('phone', 'varchar(20)', (col) => col.notNull())
    .addColumn('bio', 'text')
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db) {
  await db.schema.dropTable('doctors').ifExists().execute();
}
