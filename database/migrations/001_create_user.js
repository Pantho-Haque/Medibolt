// migrations/001_create_users_table.js
import { sql } from 'kysely'

export async function up(db) {
  await db.schema
    .createTable('users')
    // .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('id', 'uuid', (col) => 
      col.primaryKey().defaultTo(sql`gen_random_uuid()`).unique()
    )
    .addColumn('public_key', 'varchar(255)', (col) => col.notNull())
    .addColumn('salt', 'varchar(255)', (col) => col.notNull())
    // .addColumn('name', 'varchar(255)', (col) => col.notNull())
    .addColumn('email', 'varchar(255)', (col) => col.notNull().unique())
    // .addColumn('password', 'varchar(255)', (col) => col.notNull())
    // .addColumn('role', 'varchar(255)', (col) => col.notNull())
    .addColumn('created_at', 'timestamp', (col) => col.defaultTo('now()').notNull())
    .execute();
}

export async function down(db) {
  await db.schema.dropTable('users').ifExists().execute();
}