// components/AddEntryForm.tsx
import React, { useState } from 'react';
import { CompanyData } from '../types/company';

interface AddEntryFormProps {
  onAddEntry: (entry: CompanyData) => void;
  onClose: () => void;
  existingData: CompanyData[];
}

const AddEntryForm: React.FC<AddEntryFormProps> = ({ onAddEntry, onClose, existingData }) => {
  const [formData, setFormData] = useState<Partial<CompanyData>>({
    company: '',
    sales_rep: '',
    city: '',
    state: '',
    country: '',
    zipcode: '',
    employees: 0,
    revenue: 0,
    website: '',
    last_contacted: '',
    purchased: false,
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Validation functions
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Required fields validation (all except notes are required)
    if (!formData.company?.trim()) newErrors.company = 'Company name is required';
    if (!formData.sales_rep?.trim()) newErrors.sales_rep = 'Contact name is required';
    if (!formData.city?.trim()) newErrors.city = 'City is required';
    if (!formData.state?.trim()) newErrors.state = 'State is required';
    if (!formData.country?.trim()) newErrors.country = 'Country is required';
    if (!formData.zipcode?.trim()) newErrors.zipcode = 'Zipcode is required';
    if (!formData.website?.trim()) newErrors.website = 'Website is required';

    // Zipcode validation (US format)
    const zipcodeRegex = /^\d{5}(-\d{4})?$/;
    if (formData.zipcode && !zipcodeRegex.test(formData.zipcode)) {
      newErrors.zipcode = 'Please enter a valid US zipcode (e.g., 12345 or 12345-6789)';
    }

    // Website validation
    const websiteRegex = /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (formData.website && !websiteRegex.test(formData.website.replace(/^https?:\/\//, ''))) {
      newErrors.website = 'Please enter a valid website (e.g., example.com)';
    }

    // Employees validation
    if (formData.employees !== undefined && formData.employees < 0) {
      newErrors.employees = 'Employees must be a positive number';
    }

    // Revenue validation
    if (formData.revenue !== undefined && formData.revenue < 0) {
      newErrors.revenue = 'Revenue must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    // Create complete entry - id is optional so we can omit it
    const newEntry: CompanyData = {
      company: formData.company!,
      sales_rep: formData.sales_rep!,
      city: formData.city!,
      state: formData.state!,
      country: formData.country!,
      zipcode: formData.zipcode!,
      employees: formData.employees!,
      revenue: formData.revenue!,
      website: formData.website!,
      last_contacted: formData.last_contacted || new Date().toISOString().split('T')[0],
      purchased: formData.purchased || false,
      notes: formData.notes || ''
    };

    onAddEntry(newEntry);
    onClose();
  };

  const handleInputChange = (field: keyof CompanyData, value: string | number | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-xl max-w-2xl w-full overflow-hidden flex flex-col">
        {/* Header with Close Button */}
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <div>
            <h2 className="text-xl font-bold text-white">Add New Company Entry</h2>
            <p className="text-gray-400 text-sm mt-1">Fill in the company details below</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-700"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Content - No vertical scroll */}
        <div className="flex-1 overflow-hidden">
          <form onSubmit={handleSubmit} className="h-full overflow-y-auto">
            <div className="p-6 space-y-4">
              {/* Company & Contact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    value={formData.company || ''}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    className={`w-full px-3 py-2 bg-gray-700 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.company ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="Enter company name"
                  />
                  {errors.company && <p className="text-red-400 text-sm mt-1">{errors.company}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    value={formData.sales_rep || ''}
                    onChange={(e) => handleInputChange('sales_rep', e.target.value)}
                    className={`w-full px-3 py-2 bg-gray-700 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.sales_rep ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="Enter contact name"
                  />
                  {errors.sales_rep && <p className="text-red-400 text-sm mt-1">{errors.sales_rep}</p>}
                </div>
              </div>

              {/* Location */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    value={formData.city || ''}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className={`w-full px-3 py-2 bg-gray-700 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.city ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="Enter city"
                  />
                  {errors.city && <p className="text-red-400 text-sm mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    State *
                  </label>
                  <input
                    type="text"
                    value={formData.state || ''}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    className={`w-full px-3 py-2 bg-gray-700 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.state ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="Enter state"
                  />
                  {errors.state && <p className="text-red-400 text-sm mt-1">{errors.state}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Country *
                  </label>
                  <input
                    type="text"
                    value={formData.country || ''}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    className={`w-full px-3 py-2 bg-gray-700 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.country ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="Enter country"
                  />
                  {errors.country && <p className="text-red-400 text-sm mt-1">{errors.country}</p>}
                </div>
              </div>

              {/* Business Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Zipcode *
                  </label>
                  <input
                    type="text"
                    value={formData.zipcode || ''}
                    onChange={(e) => handleInputChange('zipcode', e.target.value)}
                    className={`w-full px-3 py-2 bg-gray-700 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.zipcode ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="e.g., 12345 or 12345-6789"
                  />
                  {errors.zipcode && <p className="text-red-400 text-sm mt-1">{errors.zipcode}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Employees *
                  </label>
                  <input
                    type="number"
                    value={formData.employees || 0}
                    onChange={(e) => handleInputChange('employees', parseInt(e.target.value) || 0)}
                    className={`w-full px-3 py-2 bg-gray-700 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.employees ? 'border-red-500' : 'border-gray-600'
                    }`}
                    min="0"
                  />
                  {errors.employees && <p className="text-red-400 text-sm mt-1">{errors.employees}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Revenue *
                  </label>
                  <input
                    type="number"
                    value={formData.revenue || 0}
                    onChange={(e) => handleInputChange('revenue', parseInt(e.target.value) || 0)}
                    className={`w-full px-3 py-2 bg-gray-700 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.revenue ? 'border-red-500' : 'border-gray-600'
                    }`}
                    min="0"
                  />
                  {errors.revenue && <p className="text-red-400 text-sm mt-1">{errors.revenue}</p>}
                </div>
              </div>

              {/* Website & Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Website *
                  </label>
                  <input
                    type="text"
                    value={formData.website || ''}
                    onChange={(e) => handleInputChange('website', e.target.value)}
                    className={`w-full px-3 py-2 bg-gray-700 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.website ? 'border-red-500' : 'border-gray-600'
                    }`}
                    placeholder="example.com"
                  />
                  {errors.website && <p className="text-red-400 text-sm mt-1">{errors.website}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Last Contacted
                  </label>
                  <input
                    type="date"
                    value={formData.last_contacted || ''}
                    onChange={(e) => handleInputChange('last_contacted', e.target.value)}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Purchase Status & Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={formData.purchased || false}
                      onChange={(e) => handleInputChange('purchased', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-300">Purchased</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Notes (Optional)
                </label>
                <textarea
                  value={formData.notes || ''}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Additional notes..."
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end space-x-3 p-6 border-t border-gray-700 bg-gray-800/50">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-300 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Entry
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddEntryForm;