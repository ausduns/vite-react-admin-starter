import express from 'express'
import cors from 'cors'
import { generateAppSpec, type AppGeneratorInput } from './openai.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.post('/api/generate-app-spec', async (req, res) => {
  try {
    const input: AppGeneratorInput = req.body

    if (!input.projectName || !input.purpose || !input.targetUser || !input.requiredFeatures || !input.monetization) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    const spec = await generateAppSpec(input)
    res.json(spec)
  } catch (error) {
    console.error('Error generating app spec:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to generate app specification',
    })
  }
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
