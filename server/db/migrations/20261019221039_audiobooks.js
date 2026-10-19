/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function up(knex) {
 return knex.schema.createTable('audiobooks', (table) => {
    table.increments('id').primary()
    table.string('title')
    table.string('author')
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
  return knex.schema.dropTable('audiobooks')
};
