export type LoanApplication = {
  id: string
  applicantName: string
  propertyAddress: string
  creditScore: number
  monthlyIncome: number
  requestedAmount: number
  loanTermMonths: number
  eligible: boolean
  reason: string
  crimeGrade: string
}

export type LoanApplicationRequest = {
  applicantName: string
  propertyAddress: string
  creditScore: number
  monthlyIncome: number
  requestedAmount: number
  loanTermMonths: number
}