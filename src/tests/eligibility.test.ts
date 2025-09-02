import { evaluateEligibility } from '../eligibility'

describe('evaluateEligibility', () => {
  it('rejects when credit score too low', () => {
    const res = evaluateEligibility({
      creditScore: 650,
      monthlyIncome: 8000,
      requestedAmount: 100000,
      loanTermMonths: 24,
      crimeGrade: 'A'
    })
    expect(res.eligible).toBe(false)
    expect(res.reason).toMatch(/credit score/i)
  })

  it('rejects when monthly income too low', () => {
    const res = evaluateEligibility({
      creditScore: 720,
      monthlyIncome: 2000,
      requestedAmount: 100000,
      loanTermMonths: 24,
      crimeGrade: 'A'
    })
    expect(res.eligible).toBe(false)
    expect(res.reason).toMatch(/income/i)
  })

  it('rejects when crime grade is F', () => {
    const res = evaluateEligibility({
      creditScore: 720,
      monthlyIncome: 8000,
      requestedAmount: 100000,
      loanTermMonths: 24,
      crimeGrade: 'F'
    })
    expect(res.eligible).toBe(false)
    expect(res.reason).toMatch(/crime grade/i)
  })

  it('accepts when all checks pass', () => {
    const res = evaluateEligibility({
      creditScore: 720,
      monthlyIncome: 10000,
      requestedAmount: 100000,
      loanTermMonths: 24,
      crimeGrade: 'B'
    })
    expect(res.eligible).toBe(true)
    expect(res.reason).toMatch(/passed/i)
  })
})