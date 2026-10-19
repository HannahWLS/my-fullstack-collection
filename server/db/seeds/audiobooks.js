/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('audiobooks').del()
  await knex('audiobooks').insert([
    {id: 1, title: 'The Witch', author: 'Freida McFadden'},
    {id: 2, title: 'Heart the Lover', author: 'Lily King'},
    {id: 3, title: 'Daisy Jones and the Six', author: 'Taylor Jenkins Reid'}
  ]);
};
