import express from 'express'

import * as db from '../db/audiobooks.ts'
import { AudiobookData } from '../../models/audiobooks.ts'

const router = express.Router()

// A public endpoint that anyone can access
// GET /api/v1/audiobooks
router.get('/', async (req, res) => {
  try {
    const audiobooks = await db.getAudiobooks()

    res.json({ audiobooks })
  } catch (error) {
    console.error(error)
    res.status(500).send('Something went wrong')
  }
})

// GET /api/v1/audiobooks/:id
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)

  if (!id) {
    console.error('Invalid audiobook id')
    return res.status(400).send('Bad request')
  }

  try {
    const audiobook = await db.getAudiobookById(id)

    if (!audiobook) {
      return res.status(404).send('Audiobook not found')
    }

    res.json({ audiobook })
  } catch (error) {
    console.error(error)
    res.status(500).send('Something went wrong')
  }
})

// TODO: use checkJwt as middleware
// POST /api/v1/audiobooks
router.post('/', async (req, res) => {
  const { audiobook } = req.body as { audiobook: AudiobookData }

  if (!audiobook) {
    console.error('No audiobook provided')
    return res.status(400).send('Bad request')
  }

  try {
    const newAudiobook = await db.addAudiobook(audiobook)

    res.status(201).json({ audiobook: newAudiobook })
  } catch (error) {
    console.error(error)
    res.status(500).send('Something went wrong')
  }
})

// TODO: use checkJwt as middleware
// PUT /api/v1/audiobooks
router.put('/:id', async (req, res) => {
  const { audiobook } = req.body as { audiobook: AudiobookData }

  const id = Number(req.params.id)

  if (!audiobook || !id) {
    console.error('Bad Request - no audiobook or id')
    return res.status(400).send('Bad request')
  }

  try {
    const updatedAudiobook = await db.updateAudiobook(id, audiobook)

    res.status(200).json({ audiobook: updatedAudiobook })
  } catch (error) {
    if (error instanceof Error) {
      console.error(error)
      if (error instanceof Error) {
        return res.status(500).send(error.message)
      }
      res.status(500).send('Something went wrong')
    }
  }
})

// TODO: use checkJwt as middleware
// DELETE /api/v1/audiobooks
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id)

  if (!id) {
    console.error('Invalid audiobook id')
    return res.status(400).send('Bad request')
  }

  try {
    await db.deleteAudiobook(id)

    res.sendStatus(200)
  } catch (error) {
    console.error(error)
    if (error instanceof Error) {
      return res.status(500).send(error.message)
    }
    res.status(500).send('Something went wrong')
  }
})

export default router
