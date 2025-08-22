// migrations/003_create_hospital.js
import { sql } from 'kysely'

export async function up(db) {
  await db.schema
    .createTable('hospitals')
    .addColumn('id', 'uuid', (col) => 
      col.primaryKey().defaultTo(sql`gen_random_uuid()`).unique()
    )
    .addColumn('public_key', 'varchar(255)', (col) => col.notNull())
    .addColumn('salt', 'varchar(255)', (col) => col.notNull())
    .addColumn('name', 'varchar(255)', (col) => col.notNull())
    .addColumn('license_number', 'varchar(50)', (col) => col.notNull().unique())
    .addColumn('address', 'text', (col) => col.notNull())
    .addColumn('phone', 'varchar(20)', (col) => col.notNull())
    .addColumn('email', 'varchar(100)', (col) => col.notNull().unique())
    .addColumn('website', 'varchar(255)')
    .addColumn('established_year', 'integer')
    .addColumn('accreditation', 'jsonb') // "json [{'body': 'JCI', 'valid_until': '2025-12-31'}]"
    .addColumn('pharmacy_available', 'boolean', (col) => col.defaultTo(false))
    .addColumn('lab_services', 'boolean', (col) => col.defaultTo(false))
    .addColumn('coordinates', 'jsonb') // "json {'lat': 40.7128, 'lng': -74.0060}",
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .addColumn('updated_at', 'timestamp', (col) => col.defaultTo(sql`now()`).notNull())
    .execute();
}

export async function down(db) {
  await db.schema.dropTable('hospitals').ifExists().execute();
}
