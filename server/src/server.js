import app from './app.js'
import { env } from './config/env.js'
import { connectDatabase } from './config/db.js'

async function start() {
  try {
    await connectDatabase()
    app.listen(env.port, () => console.log(`FoodWay API listening on http://localhost:${env.port}`))
  } catch (error) {
    console.error('Failed to start server:', error.message)
    process.exit(1)
  }
}

start()
