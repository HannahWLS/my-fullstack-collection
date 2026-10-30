export interface AudiobookData {
  title: string
  author: string
  narrator: string
  length: string
  description: string | null
  cover_url: string | null
}

export interface Audiobook extends AudiobookData {
  id: number
}
