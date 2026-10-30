/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function up(knex) {
  return knex.schema.alterTable('audiobooks', (table) => {
    table.string('narrator').notNullable().defaultTo('')
    table.string('length').notNullable().defaultTo('')
    table.string('description').nullable()
    table.string('cover_url').nullable()
  })
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
  return knex.schema.alterTable('audiobooks', (table) => {
    table.dropColumn('narrator')
    table.dropColumn('length')
    table.dropColumn('description')
    table.dropColumn('cover_url')
  })
}
