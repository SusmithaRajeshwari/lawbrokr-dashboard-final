import React, { useState } from 'react';
import { Card, Button, Navbar } from 'flowbite-react';
import { useBitcoinData } from '../hooks/useBitcoinData';
import PremiumBitcoinChart from './PremiumBitcoinChart';
import { useVolumeVolatilityData } from '../hooks/useVolumeVolatilityData';
import VolumeVolatilityChart from '../components/VolumeVolatilityChart';
import { useCompanyData } from '../hooks/useCompanyData';
import CompanyDataTable from '../components/CompanyDataTable';
import AddEntryForm from '../components/AddEntryForm'; // Add this import
import { CompanyData } from '../types/company'; // Add this import

const Dashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false); // Add this state

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
   const { data: bitcoinData, loading, error } = useBitcoinData(
    'https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1d&limit=30'
  );

  const { 
    data: volumeVolatilityData, 
    loading: volatilityLoading, 
    error: volatilityError 
  } = useVolumeVolatilityData(
    'https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1d&limit=180'
  );

   // 🆕 ADD THIS NEW HOOK for company data
  const { 
    data: companyData, 
    loading: companyLoading, 
    error: companyError,
    resetData,
    addEntry  // Add this function from your hook
  } = useCompanyData();

  // Add Entry Handler
  const handleAddEntry = (newEntry: CompanyData) => {
    console.log('📝 Adding new entry:', newEntry);
    addEntry(newEntry);
    setShowAddForm(false);
  };

  // Debug log for Dashboard data
  React.useEffect(() => {
    console.log('📋 Dashboard - companyData:', companyData?.length, 'loading:', companyLoading);
    console.log('📋 Dashboard - sample data:', companyData?.[0]);
  }, [companyData, companyLoading]);

// Debug log
React.useEffect(() => {
  if (bitcoinData && bitcoinData.length > 0) {
    console.log('First data point:', bitcoinData[0]);
    console.log('Date check:', new Date(bitcoinData[0].timestamp));
    console.log('Price range:', {
      min: Math.min(...bitcoinData.map(d => d.close)),
      max: Math.max(...bitcoinData.map(d => d.close))
    });
  }
}, [bitcoinData]);

React.useEffect(() => {
    if (volumeVolatilityData && volumeVolatilityData.length > 0) {
      console.log('🔍 VOLATILITY DATA DEBUG:');
      console.log('First 3 data points:', volumeVolatilityData.slice(0, 3));
      console.log('Volume range:', {
        min: Math.min(...volumeVolatilityData.map(d => d.volume)),
        max: Math.max(...volumeVolatilityData.map(d => d.volume))
      });
      console.log('Volatility range:', {
        min: Math.min(...volumeVolatilityData.map(d => d.volatility)),
        max: Math.max(...volumeVolatilityData.map(d => d.volatility))
      });
    }
  }, [volumeVolatilityData]);
  
 // 🔍 UPDATE DEBUG COMPONENT IN DASHBOARD
const DebugInfo: React.FC = () => {
  if (volumeVolatilityData && volumeVolatilityData.length > 0) {
    const volumes = volumeVolatilityData.map(d => d.volume);
    const minVolume = Math.min(...volumes);
    const maxVolume = Math.max(...volumes);
    
    return (
      <div className="fixed bottom-4 right-4 bg-green-900 p-4 rounded-lg text-white text-xs z-50 border border-green-400">
        <div className="font-bold">✅ VOLATILITY CHART DATA:</div>
        <div>Data Points: {volumeVolatilityData.length}</div>
        <div>Volume Range: ${(minVolume / 1000000000).toFixed(0)}B - ${(maxVolume / 1000000000).toFixed(0)}B</div>
        <div>Volatility Range: {Math.min(...volumeVolatilityData.map(d => d.volatility)).toFixed(1)}% - {Math.max(...volumeVolatilityData.map(d => d.volatility)).toFixed(1)}%</div>
        <div className="mt-1 text-green-300 font-semibold">
          ✅ CHART READY FOR ASSESSMENT!
        </div>
      </div>
    );
  }
  return null;
};

 // ========== ADD THE COMPANY DEBUG INFO COMPONENT HERE ==========
  const CompanyDebugInfo: React.FC = () => {
    if (companyData && companyData.length > 0) {
      return (
        <div className="fixed bottom-4 left-4 bg-blue-900 p-4 rounded-lg text-white text-xs z-50 border border-blue-400">
          <div className="font-bold">✅ COMPANY DATA:</div>
          <div>Data Points: {companyData.length}</div>
          <div>First Item: {companyData[0]?.company}</div>
          <div>Fields: {Object.keys(companyData[0] || {}).join(', ')}</div>
          <div className="mt-1 text-blue-300 font-semibold">
            ✅ TABLE SHOULD BE POPULATED!
          </div>
        </div>
      );
    }
    
    if (companyError) {
      return (
        <div className="fixed bottom-4 left-4 bg-red-900 p-4 rounded-lg text-white text-xs z-50 border border-red-400">
          <div className="font-bold">❌ COMPANY DATA ERROR:</div>
          <div>{companyError}</div>
        </div>
      );
    }
    
    if (companyLoading) {
      return (
        <div className="fixed bottom-4 left-4 bg-yellow-900 p-4 rounded-lg text-white text-xs z-50 border border-yellow-400">
          <div className="font-bold">⏳ LOADING COMPANY DATA...</div>
        </div>
      );
    }
    
    return null;
  };
  // ========== END OF COMPANY DEBUG INFO ==========

  // ========== ADD DEBUG TABLE COMPONENT HERE ==========
  const DebugTable: React.FC = () => {
    if (!companyData || companyData.length === 0) return null;

    return (
      <div className="fixed top-4 right-4 bg-purple-900 p-4 rounded-lg text-white text-xs z-50 border border-purple-400 max-w-md max-h-64 overflow-auto">
        <div className="font-bold">🔍 DEBUG TABLE DATA (First 3 rows):</div>
        {companyData.slice(0, 3).map((item, index) => (
          <div key={index} className="mt-2 p-2 bg-purple-800 rounded">
            <div><strong>Company:</strong> {item.company}</div>
            <div><strong>Contact:</strong> {item.sales_rep}</div>
            <div><strong>City:</strong> {item.city}</div>
            <div><strong>Employees:</strong> {item.employees}</div>
          </div>
        ))}
      </div>
    );
  };
  // ========== END DEBUG TABLE ==========

  // Premium SVG Icons
  const ChartIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );

  const TableIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );

  const ReportIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );

  const AutomationIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );

  const WorkflowIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
    </svg>
  );

  const BellIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM8.414 20H18a2 2 0 002-2V8a2 2 0 00-2-2H6a2 2 0 00-2 2v10a2 2 0 002 2h2.414m5.586-6v2m0 4h.01" />
    </svg>
  );

  const PlusIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );

  const CogIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );

  const Logo: React.FC = () => {
    return (
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
          </svg>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Lawbrokr</span>
          <span className="text-xs text-gray-400 font-medium">Dashboard</span>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-dark-300 overflow-hidden">
      {/* Sidebar */}
      <div className={`fixed lg:static z-40 w-64 bg-dark-200 border-r border-gray-700 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300`}>
        <div className="p-6 border-b border-gray-700">
          <Logo />
        </div>
        
        <div className="h-full overflow-y-auto py-4">
          <ul className="space-y-2">
            {/* Main Navigation */}
            <li>
              <button className="flex items-center p-3 text-white hover:bg-dark-100 rounded-lg w-full text-left">
                <ChartIcon />
                <span className="ml-3">Dashboard</span>
              </button>
            </li>
            <li>
              <button className="flex items-center p-3 text-white hover:bg-dark-100 rounded-lg w-full text-left">
                <TableIcon />
                <span className="ml-3">Company Data</span>
              </button>
            </li>
            
            {/* Divider */}
            <li className="px-3 pt-4">
              <span className="text-gray-400 text-sm font-medium">ANALYTICS</span>
            </li>
            
            {/* Reports Section */}
            <li>
              <button className="flex items-center p-3 text-gray-400 hover:bg-dark-100 rounded-lg w-full text-left">
                <ReportIcon />
                <span className="ml-3">Reports</span>
              </button>
            </li>
            <li>
              <button className="flex items-center p-3 text-gray-400 hover:bg-dark-100 rounded-lg w-full text-left">
                <AutomationIcon />
                <span className="ml-3">Automations</span>
              </button>
            </li>
            <li>
              <button className="flex items-center p-3 text-gray-400 hover:bg-dark-100 rounded-lg w-full text-left">
                <WorkflowIcon />
                <span className="ml-3">Workflows</span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Top Navigation */}
        <Navbar fluid className="bg-dark-200 border-b border-gray-700 flex-shrink-0">
          <div className="flex items-center justify-between w-full">
            <Button color="gray" className="lg:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
              ☰
            </Button>
            
            <div className="flex-1 max-w-md mx-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search anything..."
                  className="w-full bg-dark-100 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button color="gray" className="relative">
                <BellIcon />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                  12
                </span>
              </Button>
              
              <div className="relative">
                <button className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                  JS
                </button>
              </div>
            </div>
          </div>
        </Navbar>

        {/* Main Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-dark-300">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-dark-200 border-gray-700 hover:border-blue-500 transition-all duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-400 text-sm font-medium tracking-wide">Active Contacts</p>
                  <p className="text-2xl font-semibold bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent mt-2">202,123</p>
                  <p className="text-green-400 text-sm font-medium mt-1">+22,325 (12.2%) • last 12 months</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                  <ChartIcon />
                </div>
              </div>
            </Card>

            <Card className="bg-dark-200 border-gray-700 hover:border-green-500 transition-all duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-400 text-sm font-medium tracking-wide">Emails Opened</p>
                  <p className="text-2xl font-semibold bg-gradient-to-r from-emerald-200 to-green-200 bg-clip-text text-transparent mt-2">78,500</p>
                  <p className="text-green-400 text-sm font-medium mt-1">+8,500 (12.1%) • last 12 months</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <TableIcon />
                </div>
              </div>
            </Card>

            <Card className="bg-dark-200 border-gray-700 hover:border-purple-500 transition-all duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-400 text-sm font-medium tracking-wide">Avg Click Rate</p>
                  <p className="text-2xl font-semibold bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent mt-2">26.2%</p>
                  <p className="text-red-400 text-sm font-medium mt-1">-2.3% (-8.1%) • last 12 months</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                  <CogIcon />
                </div>
              </div>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
           {/* Bitcoin Price Chart */}
            <Card className="bg-dark-200 border-gray-700">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-white">Bitcoin Price</h3>
                  <p className="text-gray-400 text-sm mt-1">30-day historical data</p>
                </div>
                <Button color="blue" size="sm" className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0">
                  View Report
                </Button>
              </div>
              
              {/* Big Number Display - Like your screenshot */}
              <div className="mb-6">
                <p className="text-3xl font-bold text-white">$45,231.89</p>
                <p className="text-emerald-400 text-sm font-medium mt-1">
                  +2,325.42 (5.4%) • Last 30 days
                </p>
              </div>

           {/* Chart Container */}
            <div className="h-80 w-full bg-dark-300 rounded-lg overflow-hidden">
              {loading ? (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ChartIcon />
                    </div>
                    <p className="text-gray-400 font-medium">Loading Bitcoin Data...</p>
                  </div>
                </div>
              ) : error ? (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-red-400 font-medium">Error loading data</p>
                    <p className="text-gray-500 text-sm mt-1">{error}</p>
                  </div>
                </div>
              ) : bitcoinData && bitcoinData.length > 0 ? (
                <PremiumBitcoinChart 
                  data={bitcoinData.map(item => ({
                    timestamp: item.timestamp,
                    price: item.close
                  }))}
                />
              ) : (
                <div className="h-full flex items-center justify-center">
                  <p className="text-gray-400">No data available</p>
                </div>
              )}
            </div>
            </Card>

           
         {/* Volume vs Volatility Chart */}
          <Card className="bg-dark-200 border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-white">Volume vs Price Volatility</h3>
              <Button color="blue" size="sm" className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0">
                View Analysis
              </Button>
            </div>
            
            {volatilityLoading ? (
              <div className="h-80 bg-dark-300 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ChartIcon />
                  </div>
                  <p className="text-gray-400 font-medium">Loading Volatility Data...</p>
                </div>
              </div>
            ) : volatilityError ? (
              <div className="h-80 bg-dark-300 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <p className="text-red-400 font-medium">Error loading volatility data</p>
                  <p className="text-gray-500 text-sm mt-1">{volatilityError}</p>
                </div>
              </div>
            ) : volumeVolatilityData && volumeVolatilityData.length > 0 ? (
              <VolumeVolatilityChart data={volumeVolatilityData} />
            ) : (
              <div className="h-80 bg-dark-300 rounded-lg flex items-center justify-center">
                <p className="text-gray-400">No volatility data available</p>
              </div>
            )}
          </Card>
          </div>

         {/* Data Table Section */}
        <Card className="bg-dark-200 border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-white">Company Data</h3>
            <div className="flex space-x-3">
              <Button 
                color="gray" 
                className="border-gray-600"
                onClick={resetData}
                disabled={companyLoading}
              >
                {companyLoading ? 'Resetting...' : 'Reset Data'}
              </Button>
              <Button 
                color="blue" 
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0"
                onClick={() => setShowAddForm(true)}
              >
                <PlusIcon />
                <span>Add Entry</span>
              </Button>
            </div>
          </div>
          
          {/* Company Data Table */}
          <CompanyDataTable data={companyData} loading={companyLoading} />
        </Card>
        </div>
         {/* <DebugInfo />
         <CompanyDebugInfo />
         <DebugTable /> */}
      </div>

      {/* Add Entry Form Modal */}
      {showAddForm && (
        <AddEntryForm
          onAddEntry={handleAddEntry}
          onClose={() => setShowAddForm(false)}
          existingData={companyData || []}
        />
      )}

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;