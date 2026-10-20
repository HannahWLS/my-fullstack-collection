import request from 'superagent'
import { AudiobookData } from '../../models/audiobooks'

const rootURL = new URL(`/api/v1`, document.baseURI)

export async function getAudiobooks(): Promise<AudiobookData[]> {
  const result = await request.get(`${rootURL}/audiobooks`)

  return result.body.audiobooks
}
