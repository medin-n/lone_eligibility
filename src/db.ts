import Database from 'better-sqlite3'
import { ENV } from './config/env.js'
import { LoanApplication } from './types/types.js'

const db = new Database(ENV.DB_PATH)

db.exec(`
  CREATE TABLE IF NOT EXISTS loans (
    id TEXT PRIMARY KEY,
    applicantName TEXT NOT NULL,
    propertyAddress TEXT NOT NULL,
    creditScore INTEGER NOT NULL,
    monthlyIncome INTEGER NOT NULL,
    requestedAmount INTEGER NOT NULL,
    loanTermMonths INTEGER NOT NULL,
    eligible INTEGER NOT NULL,
    reason TEXT NOT NULL,
    crimeGrade TEXT NOT NULL
  )
`)

export const insertLoan = async (loan: LoanApplication) => {
  const stmt = db.prepare(`
    INSERT INTO loans (
      id, applicantName, propertyAddress, creditScore, monthlyIncome,
      requestedAmount, loanTermMonths, eligible, reason, crimeGrade
    ) VALUES (@id, @applicantName, @propertyAddress, @creditScore, @monthlyIncome,
      @requestedAmount, @loanTermMonths, @eligible, @reason, @crimeGrade)
  `)
  stmt.run({
    ...loan,
    eligible: loan.eligible ? 1 : 0
  })
}

export const getLoanById = async (id: string): Promise<LoanApplication | null> => {
  const row = db.prepare('SELECT * FROM loans WHERE id = ?').get(id) as LoanApplication
  if (!row) return null
  return {
    ...row,
    eligible: !!row.eligible
  } as LoanApplication
}