import dotenv from 'dotenv'

dotenv.config()

export const ENV = {
  PORT: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
  API_KEY: process.env.API_KEY || 'secret-key',
  DB_PATH: process.env.DB_PATH || ':memory:',
  MOCK_CRIME_GRADE: process.env.MOCK_CRIME_GRADE, // set to A-F to bypass scraping
  CRIMEGRADE_BASE: process.env.CRIMEGRADE_BASE || 'https://crimegrade.org'
}