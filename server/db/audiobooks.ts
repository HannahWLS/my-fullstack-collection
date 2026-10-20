import connection from './connection.ts'
import { Audiobook, AudiobookData } from '../../models/audiobooks.ts'

export async function getAudiobooks(db = connection): Promise<Audiobook[]> {
  return db('audiobooks')
    .select()
    // .orderBy('id')
}

export async function addAudiobook(
  audiobook: AudiobookData,
  db = connection,
): Promise<Audiobook> {
 
  return db('audiobooks')
    .insert(audiobook)
    .returning('*')
    .then((insertedEntries) => insertedEntries[0])
}

export async function updateAudiobook(
  id: number,
  updatedAudiobook: AudiobookData,
  db = connection,
): Promise<Audiobook> {


  return db('audiobooks')
    .where({ id })
    .update(updatedAudiobook)
    .returning('*')
    .then((updatedEntries) => updatedEntries[0])
}

export async function deleteAudiobook(id: number, db = connection) {
  return db('audiobooks').where({ id }).delete()
}
