import express from 'express'
import { apiKeyAuth } from './auth.js'
import { createLoan } from './api/createLoan.js'
import { getLoan } from './api/getLoan.js'

export const router = express.Router()

router.use(apiKeyAuth)

router.get('/health', (_, res) => res.json({ ok: true }))

router.post('/loan', async (req, res) => {
  try {
    const loan = await createLoan(req.body)
    return res.status(201).json(loan)
  } catch (e) {
    return res.status(400).json({ error: (e as Error).message })
  }
})

router.get('/loan/:id', async (req, res) => {
  try {
    const loan = await getLoan(req.params.id)
    if (!loan) return res.status(404).json({ error: 'Not found' })
    res.json(loan)
  } catch (e) {
    if ((e as Error).message === "Not Found") {
      return res.status(404).json({ error: (e as Error).message })
    }

    return res.status(400).json({ error: (e as Error).message })
  }
})