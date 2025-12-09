import { useState, useEffect } from 'react';
import { CompanyData, FakerApiResponse } from '../types/company';

// localStorage key
const COMPANY_DATA_KEY = 'company-data';

export const useCompanyData = () => {
  const [data, setData] = useState<CompanyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load data from localStorage on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Check if data exists in localStorage
        const savedData = localStorage.getItem(COMPANY_DATA_KEY);
        
        if (savedData) {
          // Data exists in localStorage, use it
          const parsedData = JSON.parse(savedData);
          console.log('📁 Loaded company data from localStorage:', parsedData.length, 'items');
          console.log('📊 Sample data:', parsedData[0]);
          setData(parsedData);
          setError(null);
        } else {
          // No data in localStorage, fetch from API
          console.log('🌐 Fetching company data from API...');
          await fetchDataFromAPI();
        }
        
      } catch (err) {
        console.error('❌ Error loading company data:', err);
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Fetch data from FakerAPI
  const fetchDataFromAPI = async () => {
    try {
      const API_URL = 'https://fakerapi.it/api/v2/custom?_quantity=10&company=company_name&country=country&state=state&city=city&zipcode=postcode&employees=counter&revenue=number&website=website&sales_rep=first_name&last_contacted=date&purchased=boolean&notes=text';
      
      console.log('🌐 Fetching from:', API_URL);
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      
      const result: FakerApiResponse = await response.json();
      
      console.log('🔍 Raw API response:', result);
      
      if (result.status === 'OK' && result.data && Array.isArray(result.data)) {
        // Transform the data to ensure proper structure
        const transformedData = result.data.map((item, index) => ({
          id: `company-${index}-${Date.now()}`,
          company: item.company || 'Unknown Company',
          country: item.country || 'Unknown Country',
          state: item.state || 'Unknown State',
          city: item.city || 'Unknown City',
          zipcode: item.zipcode || '00000',
          employees: Number(item.employees) || 0,
          revenue: Number(item.revenue) || 0,
          website: item.website || 'No website',
          sales_rep: item.sales_rep || 'Unknown',
          last_contacted: item.last_contacted || new Date().toISOString(),
          purchased: Boolean(item.purchased),
          notes: item.notes || 'No notes'
        }));
        
        console.log('✅ Transformed company data:', transformedData);
        setData(transformedData);
        
        // Save to localStorage
        localStorage.setItem(COMPANY_DATA_KEY, JSON.stringify(transformedData));
        setError(null);
      } else {
        throw new Error('Invalid API response format');
      }
    } catch (err) {
      console.error('❌ API fetch error:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch data from API');
      
      // Create fallback data
      const fallbackData: CompanyData[] = [
        {
          id: 'fallback-1',
          company: 'Example Corp',
          country: 'United States',
          state: 'California',
          city: 'San Francisco',
          zipcode: '94105',
          employees: 50,
          revenue: 5000000,
          website: 'https://example.com',
          sales_rep: 'John Doe',
          last_contacted: '2024-01-15',
          purchased: true,
          notes: 'Fallback data example'
        },
        {
          id: 'fallback-2',
          company: 'Test Company',
          country: 'United States',
          state: 'New York',
          city: 'New York',
          zipcode: '10001',
          employees: 25,
          revenue: 2500000,
          website: 'https://test.com',
          sales_rep: 'Jane Smith',
          last_contacted: '2024-01-10',
          purchased: false,
          notes: 'Another fallback example'
        }
      ];
      setData(fallbackData);
      localStorage.setItem(COMPANY_DATA_KEY, JSON.stringify(fallbackData));
    }
  };

  // Reset data (re-fetch from API)
  const resetData = async () => {
    try {
      setLoading(true);
      localStorage.removeItem(COMPANY_DATA_KEY);
      await fetchDataFromAPI();
    } catch (err) {
      console.error('❌ Error resetting data:', err);
      setError(err instanceof Error ? err.message : 'Failed to reset data');
    } finally {
      setLoading(false);
    }
  };

  // Add new entry
  const addEntry = (newEntry: CompanyData) => {
    console.log('➕ Adding new entry:', newEntry);
    const entryWithId = {
      ...newEntry,
      id: `company-new-${Date.now()}`
    };
    
    const updatedData = [...data, entryWithId];
    setData(updatedData);
    localStorage.setItem(COMPANY_DATA_KEY, JSON.stringify(updatedData));
  };

  return { 
    data, 
    loading, 
    error,
    resetData,
    addEntry
  };
};