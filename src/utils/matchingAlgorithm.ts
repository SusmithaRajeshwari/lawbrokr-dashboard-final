// utils/matchingAlgorithm.ts
import { CompanyData } from '../types/company';

export const findMatchingEntry = (newEntry: CompanyData, existingData: CompanyData[]): CompanyData | null => {
  // Fields to compare (excluding last_contacted and notes as per requirements)
  const fieldsToCompare: (keyof CompanyData)[] = [
    'company', 'sales_rep', 'city', 'state', 'country', 
    'zipcode', 'employees', 'revenue', 'website', 'purchased'
  ];

  for (const existingEntry of existingData) {
    let matchCount = 0;

    for (const field of fieldsToCompare) {
      // Handle number comparison and string comparison
      if (existingEntry[field] === newEntry[field]) {
        matchCount++;
      }

      // If we already have 5 matches, return the matching entry
      if (matchCount >= 5) {
        return existingEntry;
      }
    }
  }

  return null;
};