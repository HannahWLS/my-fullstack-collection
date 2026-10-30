/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('audiobooks').del()
  await knex('audiobooks').insert([
    {
      id: 1,
      title: 'The Witch',
      author: 'Freida McFadden',
      narrator: 'Saskia Maarleveld',
      length: '8h 30m',
      description:
        'A gripping psychological thriller filled with dark secrets, unexpected twists, and suspense.',
      cover_url:
        'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1781189968i/249334199.jpg',
    },
    {
      id: 2,
      title: 'Heart the Lover',
      author: 'Lily King',
      narrator: 'Rebecca Lowman',
      length: '9h 15m',
      description:
        'An emotional story exploring love, relationships, and the lasting impact of the people we meet.',
      cover_url:
        'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1745508457i/228110489.jpg',
    },
    {
      id: 3,
      title: 'Daisy Jones and the Six',
      author: 'Taylor Jenkins Reid',
      narrator: 'Full cast',
      length: '9h 3m',
      description:
        'The story of a fictional 1970s rock band, their rise to fame, and the relationships that ultimately tear them apart.',
      cover_url:
        'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1580255154i/40597810.jpg',
    },
    {
      id: 4,
      title: 'The Housemaid',
      author: 'Freida McFadden',
      narrator: 'Lauryn Allman',
      length: '9h 46m',
      description:
        'A young woman takes a job as a housemaid for a wealthy family, only to discover that nothing is quite as it seems.',
      cover_url:
        'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1646534743i/60556912.jpg',
    },
    {
      id: 5,
      title: 'The Seven Husbands of Evelyn Hugo',
      author: 'Taylor Jenkins Reid',
      narrator: 'Alma Cuervo',
      length: '12h 10m',
      description:
        'An ageing Hollywood icon reveals the truth behind her glamorous career, seven marriages, and greatest love.',
      cover_url:
        'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1664458703i/32620332.jpg',
    },
    {
      id: 6,
      title: 'The Silent Patient',
      author: 'Alex Michaelides',
      narrator: 'Jack Hawkins',
      length: '8h 43m',
      description:
        'A psychotherapist becomes obsessed with uncovering why a famous painter stopped speaking after a shocking crime.',
      cover_url:
        'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1668782119i/40097951.jpg',
    },
  ])
}
