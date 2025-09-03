import { insertLoan } from '../db.js'
import { evaluateEligibility } from '../eligibility.js'
import { getCrimeGradeForAddress } from '../crimeAgent.js'
import { v4 as uuidv4 } from 'uuid'
import { LoanApplication, LoanApplicationRequest } from '../types/types.js'
import { z } from 'zod'

const LoanBody = z.object({
    applicantName: z.string().min(1),
    propertyAddress: z.string().min(3),
    creditScore: z.number().int().min(0),
    monthlyIncome: z.number().positive(),
    requestedAmount: z.number().positive(),
    loanTermMonths: z.number().int().positive()
})

export async function createLoan(loanData: LoanApplicationRequest): Promise<LoanApplication> {
    const parsed = LoanBody.safeParse(loanData)
    if (!parsed.success) {
        console.log(parsed)
        throw new Error(`Invalid body: ${JSON.stringify(parsed.error.flatten())}`)
    }

    const body = parsed.data
    const crimeGrade = await getCrimeGradeForAddress(body.propertyAddress)
    const decision = evaluateEligibility({
        creditScore: body.creditScore,
        monthlyIncome: body.monthlyIncome,
        requestedAmount: body.requestedAmount,
        loanTermMonths: body.loanTermMonths,
        crimeGrade
    })
    const loan = {
        id: uuidv4(),
        applicantName: body.applicantName,
        propertyAddress: body.propertyAddress,
        creditScore: body.creditScore,
        monthlyIncome: body.monthlyIncome,
        requestedAmount: body.requestedAmount,
        loanTermMonths: body.loanTermMonths,
        eligible: decision.eligible,
        reason: decision.reason,
        crimeGrade
    }
    await insertLoan(loan)

    return loan
}