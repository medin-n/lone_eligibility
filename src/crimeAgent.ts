import { ENV } from './config/env.js'

// Mocked function for crime grade, first attempth was done with scraping the web page
export const getCrimeGradeForAddress = async (address: string): Promise<string> => {
  if (ENV.MOCK_CRIME_GRADE) return ENV.MOCK_CRIME_GRADE

  // TODO: Implement getCrimeGradeForAddress

  return 'B'
}