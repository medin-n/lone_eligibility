import express from 'express'
import { ENV } from './env.js'
import { router } from './routes.js'

const app = express()
app.use(express.json())
app.use(router)

app.listen(ENV.PORT, () => {
  console.log(`Server listening on :${ENV.PORT}`)
})