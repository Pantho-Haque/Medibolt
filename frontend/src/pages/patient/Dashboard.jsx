import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { useStores } from '../../stores/StoreContext.jsx';
import { PatientService } from '../../services/PatientService';


const PatientDashboard = observer(() => {
  const { authStore, uiStore } = useStores();
  const navigate = useNavigate();
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    document.title = 'Patient Dashboard | MediBolt';
    loadMedicalRecords();
  }, []);
  
  // Debug effect to monitor medical records state changes
  useEffect(() => {
    console.log('Medical records state updated:', medicalRecords);
  }, [medicalRecords]);
  
  const loadMedicalRecords = async () => {
    setIsLoading(true);
    try {
      const response = await PatientService.getMedicalRecords();
      console.log('Medical records response:', response);
      
      if (response.success) {
        console.log('Medical records data:', response.data);
        // Check if response.data exists and has the expected structure
        if (response.data && response.data.data) {
          setMedicalRecords(response.data.data);
        } else if (Array.isArray(response.data)) {
          // If response.data is directly an array
          setMedicalRecords(response.data);
        } else {
          console.error('Unexpected data structure:', response.data);
          setMedicalRecords([]);
        }
      } else {
        console.error('Failed to load medical records:', response.message);
        uiStore.addNotification(response.message || 'Failed to load medical records', 'error');
      }
    } catch (error) {
      console.error('Error loading medical records:', error);
      uiStore.addNotification('An error occurred while loading medical records', 'error');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleLogout = () => {
    authStore.logout();
    navigate('/login');
  };
  
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Navigation */}
      <nav className="bg-primary-600 shadow-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-xl font-bold text-white">MediBolt</span>
              </div>
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  <Link to="/patient/dashboard" className="rounded-md bg-primary-700 px-3 py-2 text-sm font-medium text-white">Dashboard</Link>
                  <Link to="/patient/medical-records" className="rounded-md px-3 py-2 text-sm font-medium text-primary-200 hover:bg-primary-700 hover:text-white">Medical Records</Link>
                  <Link to="/patient/prescriptions" className="rounded-md px-3 py-2 text-sm font-medium text-primary-200 hover:bg-primary-700 hover:text-white">Prescriptions</Link>
                  <Link to="/patient/profile" className="rounded-md px-3 py-2 text-sm font-medium text-primary-200 hover:bg-primary-700 hover:text-white">Profile</Link>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-4 flex items-center md:ml-6">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-md bg-primary-700 px-3 py-2 text-sm font-medium text-white hover:bg-primary-800"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <main>
        <div className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
          {/* Default route content */}
          <Routes>
            <Route path="/" element={
              <div className="px-4 py-6 sm:px-0">
                <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Patient Dashboard</h2>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    Welcome back, {authStore.user?.name || 'Patient'}
                  </p>
                  
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Medical Records Summary Card */}
                    <div className="overflow-hidden rounded-lg bg-white shadow dark:bg-gray-700">
                      <div className="p-5">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <svg className="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <div className="ml-5 w-0 flex-1">
                            <dl>
                              <dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Medical Records</dt>
                              <dd>
                                <div className="text-lg font-medium text-gray-900 dark:text-white">
                                  {isLoading ? '...' : medicalRecords.length}
                                </div>
                              </dd>
                            </dl>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-50 px-5 py-3 dark:bg-gray-800">
                        <div className="text-sm">
                          <Link to="/patient/medical-records" className="font-medium text-primary-600 hover:text-primary-500">
                            View all
                          </Link>
                        </div>
                      </div>
                    </div>
                    
                    {/* Prescriptions Card */}
                    <div className="overflow-hidden rounded-lg bg-white shadow dark:bg-gray-700">
                      <div className="p-5">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <svg className="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                          </div>
                          <div className="ml-5 w-0 flex-1">
                            <dl>
                              <dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Prescriptions</dt>
                              <dd>
                                <div className="text-lg font-medium text-gray-900 dark:text-white">0</div>
                              </dd>
                            </dl>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-50 px-5 py-3 dark:bg-gray-800">
                        <div className="text-sm">
                          <Link to="/patient/prescriptions" className="font-medium text-primary-600 hover:text-primary-500">
                            View all
                          </Link>
                        </div>
                      </div>
                    </div>
                    
                    {/* Request Prescription Card */}
                    <div className="overflow-hidden rounded-lg bg-white shadow dark:bg-gray-700">
                      <div className="p-5">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <svg className="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div className="ml-5 w-0 flex-1">
                            <dl>
                              <dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Request Prescription</dt>
                              <dd>
                                <div className="text-sm font-medium text-gray-900 dark:text-white">
                                  Request a new prescription from your doctor
                                </div>
                              </dd>
                            </dl>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-50 px-5 py-3 dark:bg-gray-800">
                        <div className="text-sm">
                          <Link to="/patient/request-prescription" className="font-medium text-primary-600 hover:text-primary-500">
                            Request Now
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Recent Medical Records */}
                  <div className="mt-8">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Recent Medical Records</h3>
                    <div className="mt-4 overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                      {isLoading ? (
                        <div className="flex justify-center py-8">
                          <svg className="h-8 w-8 animate-spin text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                        </div>
                      ) : medicalRecords.length > 0 ? (
                        <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-700">
                          <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                              <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-white sm:pl-6">Date</th>
                              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">Type</th>
                              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">Title</th>
                              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">Description</th>
                              <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                                <span className="sr-only">View</span>
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900">
                            {medicalRecords.map((record, index) => {
                              console.log('Rendering record:', record);
                              return (
                                <tr key={record.id || index}>
                                  <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 dark:text-white sm:pl-6">
                                    {record.issue_date ? new Date(record.issue_date).toLocaleDateString() : 'N/A'}
                                  </td>
                                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                                    {record.record_type || 'Unknown'}
                                  </td>
                                  <td className="px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                                    {record.title || 'Untitled'}
                                  </td>
                                  <td className="px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                                    {record.description || 'No description'}
                                  </td>
                                  <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                                    {record.file_link ? (
                                      <a href={record.file_link} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-900 dark:hover:text-primary-400">
                                        View<span className="sr-only">, {record.title || 'record'}</span>
                                      </a>
                                    ) : (
                                      <span className="text-gray-400">No file</span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      ) : (
                        <div className="py-8 text-center text-gray-500 dark:text-gray-400">
                          No medical records found
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            } />
            {/* Additional routes will be added here */}
            {/* <Route path="/medical-records" element={<MedicalRecords />} /> */}
            {/* <Route path="/prescriptions" element={<Prescriptions />} /> */}
            {/* <Route path="/profile" element={<Profile />} /> */}
          </Routes>
        </div>
      </main>
    </div>
  );
});

export default PatientDashboard;
