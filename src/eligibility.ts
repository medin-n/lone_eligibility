export type EligibilityInput = {
  creditScore: number
  monthlyIncome: number
  requestedAmount: number
  loanTermMonths: number
  crimeGrade: string
}

export type EligibilityResult = {
  eligible: boolean
  reason: string
}

const isCrimeGradeFail = (grade: string) => grade.trim().toUpperCase() === 'F'

export const evaluateEligibility = (i: EligibilityInput): EligibilityResult => {
  if (i.creditScore < 700) {
    return { eligible: false, reason: 'Credit score too low' }
  }
  const monthlyPayment = i.requestedAmount / i.loanTermMonths
  const requiredIncome = monthlyPayment * 1.5
  if (i.monthlyIncome <= requiredIncome) {
    return { eligible: false, reason: 'Monthly income too low' }
  }
  if (isCrimeGradeFail(i.crimeGrade)) {
    return { eligible: false, reason: 'Property area crime grade too low' }
  }
  return { eligible: true, reason: 'Passed all checks' }
}