import React, { useState, useMemo } from 'react';
import { CompanyData } from '../types/company';

interface CompanyDataTableProps {
  data: CompanyData[];
  loading?: boolean;
}

const CompanyDataTable: React.FC<CompanyDataTableProps> = ({ data, loading = false }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  console.log('🔍 CompanyDataTable received:', data?.length, 'items');

  // Calculate pagination values
  const totalPages = Math.ceil(data.length / recordsPerPage);
  const currentData = useMemo(() => {
    const startIndex = (currentPage - 1) * recordsPerPage;
    return data.slice(startIndex, startIndex + recordsPerPage);
  }, [data, currentPage, recordsPerPage]);

  // Pagination handlers
  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (loading) {
    return (
      <div className="h-96 rounded-xl flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700/50 shadow-lg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">Loading company data...</p>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="h-96 rounded-xl flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700/50 shadow-lg">
        <div className="text-center">
          <p className="text-gray-400 text-lg">No company data available</p>
          <p className="text-gray-500 text-sm mt-2">Please check your data source</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-700/50 bg-gradient-to-br from-gray-900 to-gray-800 shadow-lg overflow-hidden">
      {/* Enhanced Header */}
      <div className="flex justify-between items-center p-6 bg-gradient-to-r from-gray-800 to-gray-900 border-b border-gray-700/50">
        <div>
          <h3 className="text-xl font-bold text-white">Company Records</h3>
          <p className="text-gray-400 text-sm mt-1">Comprehensive overview of all company data</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-400">Total records</div>
          <div className="text-lg font-semibold text-white">{data.length}</div>
        </div>
      </div>
      
      {/* Table Container with Horizontal Scroll */}
      <div className="overflow-x-auto w-full">
        <div className="min-w-[1100px]"> {/* Reduced minimum width since we removed one column */}
          <table className="w-full">
            <thead className="bg-gray-800/80">
              <tr>
                <th className="p-4 text-left text-sm font-semibold text-gray-200 uppercase tracking-wider border-r border-gray-700/50 w-[200px]">
                  Company
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-200 uppercase tracking-wider border-r border-gray-700/50 w-[120px]">
                  Contact
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-200 uppercase tracking-wider border-r border-gray-700/50 w-[150px]">
                  City
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-200 uppercase tracking-wider border-r border-gray-700/50 w-[150px]">
                  Country
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-200 uppercase tracking-wider border-r border-gray-700/50 w-[100px]">
                  Zipcode
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-200 uppercase tracking-wider border-r border-gray-700/50 w-[100px]">
                  Employees
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-200 uppercase tracking-wider border-r border-gray-700/50 w-[120px]">
                  Revenue
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-200 uppercase tracking-wider border-r border-gray-700/50 w-[150px]">
                  Website
                </th>
                <th className="p-4 text-left text-sm font-semibold text-gray-200 uppercase tracking-wider w-[100px]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {currentData.map((item, index) => (
                <tr 
                  key={index} 
                  className="hover:bg-gray-800/50 transition-colors duration-150 group"
                >
                  <td className="p-4 text-white font-medium border-r border-gray-700/30 group-hover:border-gray-600/50 w-[200px]">
                    {item.company}
                  </td>
                  <td className="p-4 text-gray-300 border-r border-gray-700/30 group-hover:border-gray-600/50 w-[120px]">
                    {item.sales_rep}
                  </td>
                  <td className="p-4 text-gray-300 border-r border-gray-700/30 group-hover:border-gray-600/50 w-[150px]">
                    {item.city}
                  </td>
                  <td className="p-4 text-gray-300 border-r border-gray-700/30 group-hover:border-gray-600/50 w-[150px]">
                    {item.country}
                  </td>
                  <td className="p-4 text-gray-300 border-r border-gray-700/30 group-hover:border-gray-600/50 w-[100px]">
                    {item.zipcode}
                  </td>
                  <td className="p-4 text-gray-300 border-r border-gray-700/30 group-hover:border-gray-600/50 w-[100px]">
                    <span className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-blue-500/10 text-blue-300 text-sm font-medium">
                      {item.employees}
                    </span>
                  </td>
                  <td className="p-4 text-green-400 font-semibold border-r border-gray-700/30 group-hover:border-gray-600/50 w-[120px]">
                    {item.revenue ? `$${item.revenue.toLocaleString()}` : '-'}
                  </td>
                  <td className="p-4 text-blue-400 border-r border-gray-700/30 group-hover:border-gray-600/50 w-[150px]">
                    <a 
                      href={`https://${item.website}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:underline hover:text-blue-300 transition-colors truncate block"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.website}
                    </a>
                  </td>
                  <td className="p-4 w-[100px]">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${
                      item.purchased 
                        ? 'bg-green-900/50 text-green-300 border border-green-700' 
                        : 'bg-yellow-900/50 text-yellow-300 border border-yellow-700'
                    }`}>
                      {item.purchased ? 'Purchased' : 'Pending'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Pagination Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-center p-4 bg-gray-800/80 border-t border-gray-700/50 gap-4">
        {/* Page Info */}
        <div className="text-sm text-gray-400">
          Showing <span className="text-white font-semibold">{currentData.length}</span> of{' '}
          <span className="text-white font-semibold">{data.length}</span> records
          {totalPages > 1 && (
            <span> • Page <span className="text-white font-semibold">{currentPage}</span> of{' '}
            <span className="text-white font-semibold">{totalPages}</span></span>
          )}
        </div>

        {/* Pagination Buttons - Only show if multiple pages */}
        {totalPages > 1 && (
          <div className="flex items-center space-x-2">
            {/* Previous Button */}
            <button
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                currentPage === 1
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
            >
              Previous
            </button>

            {/* Page Numbers */}
            <div className="flex space-x-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`w-8 h-8 rounded-md text-sm font-medium transition-colors ${
                    currentPage === page
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                currentPage === totalPages
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyDataTable;