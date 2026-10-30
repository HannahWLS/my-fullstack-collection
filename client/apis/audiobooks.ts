import request from 'superagent'
import { Audiobook, AudiobookData } from '../../models/audiobooks'

const rootURL = new URL(`/api/v1`, document.baseURI)

export async function getAudiobooks(): Promise<Audiobook[]> {
  const result = await request.get(`${rootURL}/audiobooks`)

  return result.body.audiobooks
}

export async function getAudiobookById(id: number): Promise<Audiobook> {
  const result = await request.get(`${rootURL}/audiobooks/${id}`)

  return result.body.audiobook
}

export async function updateAudiobook(
  id: number,
  updatedAudiobook: AudiobookData,
): Promise<Audiobook> {
  const result = await request
    .put(`${rootURL}/audiobooks/${id}`)
    .send({ audiobook: updatedAudiobook })

  return result.body.audiobook
}

export async function addAudiobook(
  newAudiobook: AudiobookData,
): Promise<Audiobook> {
  const result = await request
    .post(`${rootURL}/audiobooks`)
    .send({ audiobook: newAudiobook })

  return result.body.audiobook
}

export async function deleteAudiobook(id: number): Promise<void> {
  await request.delete(`${rootURL}/audiobooks/${id}`)

  return
}
